//This file will load the user data that is in csv format
import fs from 'fs'; //It is the one that allows me to read files, it can read different types of files depending on what is assigned
import path from 'path'; //This shows the current route
import csv from 'csv-parser'; //Library needed to read the CSV format
import { pool } from "../conexion_db.js" //It is the one that allows the connection to the DB, NOTE as pool is not in the same folder, you have to use "../" and it always says .js

export async function transaction() {
//First step, find the file you want to upload to mysql
    const rute = path.resolve('src/services/data/transaction(6).csv');
    const transaction = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(rute)
            .pipe(csv())
            .on("data", (line) => {
                //Step 2, with the push method, pass the headers of each column, these must match each other
                transaction.push([
                    line.id_transaction,
                    line.date_time,
                    line.transaction_amount,
                    line.id_status_transaction,
                    line.id_type_transaction,
                    line.id_user,
                    line.id_platform,
                    line.id_bill
                ]);
            })
            .on('end', async () => {
                try {
                    //Step 3, you will write exactly how you insert data into the DBMS
                    const sql = 'INSERT INTO transactions (id_transaction,date_time,transaction_amount,id_status_transaction,id_type_transaction,id_user,id_platform,id_bill) VALUES ?';
                    const [result] = await pool.query(sql, [transaction]);

                    //With the affectedRows method, the system will realize that we altered the rows and will send us the number of affected rows.
                    console.log(`✅ ${result.affectedRows} loans were inserted.`);
                    resolve(); // Finish successfully
                } catch (error) {
                    console.error('❌ Error inserting loans:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error('❌ Error reading loan CSV file:', err.message);
                reject(err);
            });
    });
}