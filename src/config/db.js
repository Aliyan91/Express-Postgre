import pkg from "pg";
import dotenv from 'dotenv';
dotenv.config();
const { Pool } = pkg;

const pool  = new Pool({
    user : process.env.USER,
    host: process.env.HOST,
    database: process.env.DATABASE,
    port : process.env.DBPORT,
    password : process.env.PASSWORD,

});

pool.on('connect',()=>{
    console.log('Connected to DataBase');

});

export default pool;