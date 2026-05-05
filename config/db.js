import { Pool } from 'pg';

// create connection with pool
const pool = new Pool({
   user: 'nanutdev',
   password: 'sudosu99#',
   host: 'localhost',
   port: 5432,
   database: 'blog_api',
});

const connectDB = async () => {
   pool.connect((err, client, release) => {
      // validation connection
      if (err) {
         return console.log('Failed connection to database:', err.stack);
      }
      console.log('>Connected to PostgreSQL!');
      release(); // release client back to the pool
   });
};

// export pool
export { connectDB, pool };
