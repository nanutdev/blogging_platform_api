import { pool } from '../config/db.js';

// read all posting
export const readPosting = async (req, res, next) => {
   try {
      // get terminologi in parameter query
      const { term } = req.query;

      // if term is set
      if (term) {
         const filteredPosting = await pool.query(`SELECT * FROM posting_blog WHERE title LIKE '%${term}%' OR content LIKE '%${term}%' OR category LIKE '%${term}%' OR '${term}' = ANY(tags)`);

         return res.status(200).json({
            success: true,
            data: filteredPosting.rows,
         });
      }

      const dataPosting = await pool.query('SELECT * FROM posting_blog ORDER BY id DESC');

      if (!dataPosting) return res.status(404).json({ success: false, message: 'posting not found!' });

      res.status(200).json({
         success: true,
         total_data: dataPosting.rowCount,
         article: dataPosting.rows,
      });
   } catch (error) {
      next(error);
   }
};

// read data by id
export const readPostingById = async (req, res, next) => {
   try {
      // find data by id
      const id = req.params.id;
      const result = await pool.query(`SELECT * FROM posting_blog WHERE id = ${id}`);

      if (result.rowCount === 0) {
         return res.status(404).json({
            success: false,
            message: 'Data not found!',
         });
      }

      return res.status(200).json({
         success: true,
         articles: result.rows,
      });
   } catch (error) {
      next(error);
   }
};

// create posting
export const createPosting = async (req, res, next) => {
   try {
      const { title, content, category, tags } = req.body ?? {};
      // insert to database
      await pool.query('INSERT INTO posting_blog (title, content, category, tags,createdAt) VALUES ($1, $2, $3, $4, NOW())', [title, content, category, tags]);

      res.status(201).json({
         success: true,
         message: 'Added data posting success!',
         posting: title,
      });
   } catch (error) {
      next(error);
   }
};

// update posting
export const updatePosting = async (req, res, next) => {
   try {
      const id = req.params.id;
      const { title, content, category, tags } = req.body ?? {};

      // create array for fields, values and index
      let fields = [];
      let values = [];
      let index = 1;

      // validate if req undefined
      if (title !== undefined) {
         fields.push(`title = $${index++}`);
         values.push(title);
      }
      if (content !== undefined) {
         fields.push(`content = $${index++}`);
         values.push(content);
      }
      if (category !== undefined) {
         fields.push(`category = $${index++}`);
         values.push(category);
      }
      if (tags !== undefined) {
         fields.push(`tags = $${index++}`);
         values.push(tags);
      }

      if (fields.length == 0) {
         return res.status(400).json({
            success: false,
            message: 'No data is send or changed',
         });
      }

      // push updatedat and id
      fields.push(`updatedAt = NOW()`);
      values.push(id);

      // query updated
      const queryText = `UPDATE posting_blog SET ${fields.join(', ')} WHERE id = $${index} RETURNING *`;

      const result = await pool.query(queryText, values);

      if (result.rowCount === 0) {
         return res.status(404).json({
            success: false,
            message: 'Posting not found!',
         });
      }

      res.status(200).json({
         success: true,
         message: 'Update data posting success',
         posting: result.rows[0],
      });
   } catch (error) {
      next(error);
   }
};

// delete posting by id
export const detelePosting = async (req, res, next) => {
   try {
      // get id
      const id = req.params.id;

      // query delete
      const result = await pool.query(`DELETE FROM posting_blog WHERE id = ${id}`);

      if (result.rowCount === 0) {
         return res.status(404).json({
            success: false,
            message: 'Posting not found!',
         });
      }

      return res.status(204).json({
         success: true,
         message: 'Successfully deleted data posting',
      });
   } catch (error) {
      next(error);
   }
};
