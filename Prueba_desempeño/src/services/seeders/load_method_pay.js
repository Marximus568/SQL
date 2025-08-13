//This file will load the book data that is in csv format
import fs from 'fs'; // It is the one that allows me to read files, it can read different types of files depending on what is assigned
import path from 'path'; //This shows the current route
import csv from 'csv-parser'; //Library needed to read the CSV format
import { pool } from "../conexion_db.js" //It is the one that allows the connection to the DB, NOTE as pool is not in the same folder, you have to use "../" and it always says .js

export async function method_of_pay() {
//First step, find the file you want to upload to mysql
    const rute = path.resolve('src/services/data/method_of_pay(2).csv');
    const platform = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(rute)
            .pipe(csv())
            .on("data", (line) => {
                //Step 2, with the push method, pass the headers of each column, these must match each other
                platform.push([
                    line.id_platform,
                    line.platform,
                ]);
            })
            .on('end', async () => {
                try {
                    //Step 3, you will write exactly how you insert data into the DBMS
                    const sql = 'INSERT INTO platforms (id_platform,platform) VALUES ?';
                    const [result] = await pool.query(sql, [platform]);

                    //With the affectedRows method, the system will realize that we altered the rows and will send us the number of affected rows.
                    console.log(`✅ Inserted ${result.affectedRows} platforms.`);
                    resolve(); // Finish successfully
                } catch (error) {
                    console.error('❌ Error inserting platforms:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error('❌ Error reading CSV file from platforms:', err.message);
                reject(err);
            });
    });
}