import pool from "../config/db.js";

export const getAllNurses = async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT id, name, department, shift
      FROM nurses
      `);

    res.status(200).json({ success: true, data: rows });
  } catch (error) {
    console.error("Error executing query:", error);
    res
      .status(500)
      .json({ message: "Failed to fetch nurses from the database" });
  }
};

export const getNurseById = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      `
      SELECT * FROM nurses
      WHERE id = ?`,
      [req.params.id]
    );

    if (rows.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Nurse not found" });
    }
    res.status(200).json({ success: true, data: rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const addNurse = async (req, res) => {
  try {
    const { name, department, shift } = req.body;

    if (!name || !department || !shift) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const [result] = await pool.execute(
      `
        INSERT INTO nurses (name, department, shift)
        VALUES (?, ?, ?)
      `,
      [name, department, shift]
    );
    res.status(201).json({
      success: true,
      message: "Nurse added successfully",
      id: result.insertId,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateNurse = async (req, res) => {
  try {
    const { name, department, shift } = req.body;
    const [result] = await pool.execute(
      `
      UPDATE nurses
      SET name = ?, department = ?, shift = ?
      WHERE id = ?
      `,
      [name, department, shift, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Nurse not found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Nurse updated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteNurse = async (req, res) => {
  try {
    const [result] = await pool.execute(
      `
      DELETE FROM nurses
      WHERE id = ?
      `,
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Nurse not found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Nurse deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
