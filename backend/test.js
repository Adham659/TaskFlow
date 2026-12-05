const pool=require('./config/db');

const testdb=async ()=>{
    try {
        const result=await pool.query(`select NOW()`);
        console.log('Database conection seccessfuly');
        console.log(result.rows[0]);
    } catch (error) {
        console.log(error);
    }
}
testdb();