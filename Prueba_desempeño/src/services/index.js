import express from "express";
import { pool } from "./conexion_db.js";
import cors from "cors";

//We use Express to create the routes
const app = express();
//This allows Express to read the information that arrives in JSON format and then create it in an object
app.use(express.json());
//Allows the backend to be consumed by the frontend
app.use(cors());

//The following code block demonstrates how each route is created and then used in the frontend

//GET
app.get("/users", async (request, response) => {
  try {
    //Here we will make the query so that the information is displayed
    const [line] = await pool.query(` SELECT * FROM users`);

    return response.json(line);
  } catch (error) {
    response.status(500).json({
      status: "error",
      endpoint: request.originalUrl,
      method: request.method,
      message: error.message,
    });
  }
});

app.get("/users/:id_user", async (request, response) => {
  try {
    const query = `SELECT * FROM users WHERE id_user = ?`;
    const { id_user } = request.params;

    //Here we will make the query so that the information is displayed
    const [line] = await pool.query(query, id_user);

    return response.json(line[0]);
  } catch (error) {
    response.status(500).json({
      status: "error",
      endpoint: request.originalUrl,
      method: request.method,
      message: error.message,
    });
  }
});

//POST
app.post("/users", async (request, response) => {
  try {
    const { full_name, identification, address, phone, email } = request.body;

    const query = `INSERT INTO users (full_name, identification, address, phone, email) 
    VALUES (?, ?, ?, ?, ?)`;

    const values = [full_name, identification, address, phone, email];

    const [result] = await pool.query(query, values);

    response.status(201).json({
      mensaje: "user created successfully",
    });
  } catch (error) {
    response.status(500).json({
      status: "error",
      endpoint: request.originalUrl,
      method: request.method,
      message: error.message,
    });
  }
});

//PUT

app.put("/users/:id_user", async (request, response) => {
  try {
    const { id_user } = request.params;

    const { full_name, identification, address, phone, email } = request.body;

    const query = `UPDATE users SET
        full_name = ?,
    identification  = ?,
    address  = ?,
    phone  = ?,
    email = ?
    WHERE id_user = ?`;

    const values = [full_name, identification, address, phone, email, id_user];

    const [result] = await pool.query(query, values);

    if (result.affectedRows != 0) {
      return response.json({ mensaje: "updated user" });
    }
  } catch (error) {
    response.status(500).json({
      status: "error",
      endpoint: request.originalUrl,
      method: request.method,
      message: error.message,
    });
  }
});
//DELETE
app.delete("/users/:id_user", async (request, response) => {
  try {
    const { id_user } = request.params

    const query = `DELETE FROM users WHERE id_user = ?`

    const values = [id_user]

    const [result] = await pool.query(query, values)
    if (result.affectedRows != 0) {
      return response.json({ mensaje: "deleted user" })
    }
  }
  catch (error) {
    response.status(500).json({
      status: "error",
      endpoint: request.originalUrl,
      method: request.method,
      message: error.message,
    });
  }
})

//ADVANCED QUERY
app.get("/query1", async (request, response) => {
  try {
    //Here we will make the query so that the information is displayed
    const [line] = await pool.query(` `);

    return response.json(line);
  } catch (error) {
    response.status(500).json({
      status: "error",
      endpoint: request.originalUrl,
      method: request.method,
      message: error.message,
    });
  }
});


app.listen(3000, () => {
  console.log("the server has been activing, endPoint http://localhost:3000");
});
