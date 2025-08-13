//This file will load the book data that is in csv format
import fs from 'fs'; // It is the one that allows me to read files, it can read different types of files depending on what is assigned
import path from 'path'; //This shows the current route
import csv from 'csv-parser'; //Library needed to read the CSV format
import { pool } from "../conexion_db.js" //It is the one that allows the connection to the DB, NOTE as pool is not in the same folder, you have to use "../" and it always says .js

export async function status_transaction() {
//First step, find the file you want to upload to mysql
    const rute = path.resolve('src/services/data/status_transaction(3).csv');
    const status = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(rute)
            .pipe(csv())
            .on("data", (line) => {
                //Step 2, with the push method, pass the headers of each column, these must match each other
                status.push([
                    line.id_status_transaction,
                    line.status_transaction.trim(),
                ]);
            })
            .on('end', async () => {
                try {
                    //Step 3, you will write exactly how you insert data into the DBMS
                    const sql = 'INSERT INTO status_platforms (id_status_transaction,status_transaction) VALUES ?';
                    const [result] = await pool.query(sql, [status]);

                    //With the affectedRows method, the system will realize that we altered the rows and will send us the number of affected rows.
                    console.log(`✅ ${result.affectedRows} states were inserted.`);
                    resolve(); // Finish successfully
                } catch (error) {
                    console.error('❌ Error inserting states:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error('❌ Error reading CSV file of states:', err.message);
                reject(err);
            });
    });
}