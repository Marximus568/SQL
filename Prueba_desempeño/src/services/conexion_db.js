//The next step is to create a variable that will have access to the database so that we can then do whatever we want.
//Inside the createPool we will create an object.
import mysql from "mysql2/promise"
export const pool = mysql.createPool({
    host: "baonctbruf0vh8e3mke5-mysql.services.clever-cloud.com",
    database: "baonctbruf0vh8e3mke5",
    password: "nu3ViSJf1S8bgGSfx61Y",
    user: "u6vshqrifqenm4jd",
    port: 3306,
    connectionLimit: 10, //Controls the number of active connections at the same time
    waitForConnections: true, //When the connection limit is reached, if set to true, users will be placed
    queueLimit: 0 //Maximum number of requests waiting (0 = no limit)
})

//The entire block of code above is for the system to access the database

//For testing
async function test() {
    try {
        const connection = await pool.getConnection();
        console.log('✅ Connection to the database successful');
        connection.release();
    } catch (error) {
        console.error('❌ Error connecting to database:', error.message);
    }
}

test()