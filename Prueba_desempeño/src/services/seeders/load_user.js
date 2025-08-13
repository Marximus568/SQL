//This file will load the user data that is in csv format


import fs from 'fs'; // It is the one that allows me to read files, it can read different types of files depending on what is assigned
import path from 'path'; // This shows the current route
import csv from 'csv-parser'; //Libreria necesaria para que pueda leer el formato csv
import { pool } from "../conexion_db.js" //It is the one that allows the connection to the DB, NOTE as pool is not in the same folder, you have to use "../" and it always says .js

export async function user() {
//First step, find the file you want to upload to mysql
    const rute = path.resolve('src/services/data/user(1).csv');
    const user = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(rute)
            .pipe(csv())
            .on("data", (line) => {
                //Paso 2, con el metodo push, pasar los encabezados de cada columna, estos deben coincidir entre si
                user.push([
                    line.id_user,
                    line.full_name.trim(),
                    line.identification,
                    line.address,
                    line.phone,
                    line.email
                ]);
            })
            .on('end', async () => {
                try {
                    //Step 3, you will write exactly how you insert data into the DBMS
                    const sql = 'INSERT INTO users (id_user,full_name,identification,address,phone,email) VALUES ?';
                    const [result] = await pool.query(sql, [user]);

                    //With the affectedRows method, the system will realize that we altered the rows and will send us the number of affected rows.
                    console.log(`✅${result.affectedRows} users were inserted.`);
                    resolve(); // Finish successfully
                } catch (error) {
                    console.error('❌ Error inserting users:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error('❌ Error reading user CSV file:', err.message);
                reject(err);
            });
    });
}