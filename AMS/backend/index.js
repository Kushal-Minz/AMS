const mysql = require("mysql2");
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const bcrypt = require("bcrypt");

const app = express();
const PORT = process.env.PORT || 3000; // Default port is 3000, or use an environment variable
app.use(cors());
// Middleware to parse JSON requests
app.use(bodyParser.json());

// Create a connection
const connection = mysql.createConnection({
  host: "127.0.0.1", // MySQL server host
  port: 3306,
  user: "root", // MySQL username
  password: "root@2025", // Empty password for the locally initialized MySQL server
  database: "ams", // Database name
});

// Establish the connection
connection.connect((err) => {
  if (err) {
    console.error("Error connecting to MySQL database:", err);
    return;
  }
  console.log("Connected to MySQL database successfully!");
});

// Helper function for error handling
const handleError = (res, error) => {
  console.error(error);
  res.status(500).json({ success: false, message: "Internal server error" });
};

// GET endpoint to retrieve all students
app.get("/api/students", (req, res) => {
  try {
    const query =
      "SELECT id, first_name, last_name, email, phone_number, created_at, updated_at FROM students";

    connection.query(query, (err, results) => {
      if (err) return handleError(res, err);

      res.status(200).json({
        success: true,
        count: results.length,
        data: results,
      });
    });
  } catch (error) {
    handleError(res, error);
  }
});

// GET endpoint to retrieve a single student by ID
app.get("/api/students/:id", (req, res) => {
  try {
    const query =
      "SELECT id, first_name, last_name, email, phone_number, created_at, updated_at FROM students WHERE id = ?";

    connection.query(query, [req.params.id], (err, results) => {
      if (err) return handleError(res, err);

      if (results.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Student not found",
        });
      }

      res.status(200).json({
        success: true,
        data: results[0],
      });
    });
  } catch (error) {
    handleError(res, error);
  }
});

// POST endpoint to create a new student
app.post("/api/students", (req, res) => {
  try {
    const {
      first_name,
      last_name,
      email,
      phone_number,
      password,
      confirm_password,
    } = req.body;

    // Basic validation
    if (!first_name || !last_name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide first name, last name, email, and password",
      });
    }

    // Check if passwords match
    if (password !== confirm_password) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match",
      });
    }

    // Check if email already exists
    connection.query(
      "SELECT id FROM students WHERE email = ?",
      [email],
      (err, existingUsers) => {
        if (err) return handleError(res, err);

        if (existingUsers.length > 0) {
          return res.status(400).json({
            success: false,
            message: "Email already in use",
          });
        }

        // Hash the password
        const saltRounds = 10;
        bcrypt.hash(password, saltRounds, (err, hashedPassword) => {
          if (err) return handleError(res, err);

          // Insert the new student
          const insertQuery =
            "INSERT INTO students (first_name, last_name, email, phone_number, password) VALUES (?, ?, ?, ?, ?)";
          connection.query(
            insertQuery,
            [first_name, last_name, email, phone_number, hashedPassword],
            (err, result) => {
              if (err) return handleError(res, err);

              // Get the newly created student
              connection.query(
                "SELECT id, first_name, last_name, email, phone_number, created_at FROM students WHERE id = ?",
                [result.insertId],
                (err, newStudent) => {
                  if (err) return handleError(res, err);

                  res.status(201).json({
                    success: true,
                    message: "Student registered successfully",
                    data: newStudent[0],
                  });
                },
              );
            },
          );
        });
      },
    );
  } catch (error) {
    handleError(res, error);
  }
});

app.post("/api/login", (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    connection.query(
      "SELECT id, first_name, last_name, email, password FROM students WHERE email = ?",
      [email],
      (err, results) => {
        if (err) return handleError(res, err);

        if (results.length === 0) {
          return res.status(401).json({
            success: false,
            message: "Invalid email or password",
          });
        }

        const user = results[0];

        // Compare passwords
        bcrypt.compare(password, user.password, (err, match) => {
          if (err) return handleError(res, err);

          if (!match) {
            return res.status(401).json({
              success: false,
              message: "Invalid email or password",
            });
          }

          // Don't send password back
          delete user.password;

          res.status(200).json({
            success: true,
            message: "Login successful",
            data: user,
          });
        });
      },
    );
  } catch (error) {
    handleError(res, error);
  }
});

// GET endpoint to retrieve all faculties
app.get("/api/faculties", (req, res) => {
  try {
    const query = "SELECT * FROM faculty";

    connection.query(query, (err, results) => {
      if (err) return handleError(res, err);

      res.status(200).json({
        success: true,
        count: results.length,
        data: results,
      });
    });
  } catch (error) {
    handleError(res, error);
  }
});

// GET endpoint to retrieve a single faculty by ID
app.get("/api/faculties/:id", (req, res) => {
  try {
    const query = "SELECT * FROM faculty WHERE id = ?";

    connection.query(query, [req.params.id], (err, results) => {
      if (err) return handleError(res, err);

      if (results.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Faculty not found",
        });
      }

      res.status(200).json({
        success: true,
        data: results[0],
      });
    });
  } catch (error) {
    handleError(res, error);
  }
});

// POST endpoint to create a new faculty
app.post("/api/faculties", (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      joining_date,
      experience,
      department,
      position,
    } = req.body;

    // Basic validation
    if (!name || !email || !joining_date || !department || !position) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide name, email, joining date, department, and position",
      });
    }

    // Check if email already exists
    connection.query(
      "SELECT id FROM faculty WHERE email = ?",
      [email],
      (err, existingFaculty) => {
        if (err) return handleError(res, err);

        if (existingFaculty.length > 0) {
          return res.status(400).json({
            success: false,
            message: "Email already in use",
          });
        }

        // Insert the new faculty
        const insertQuery =
          "INSERT INTO faculty (name, email, phone, joining_date, experience, department, position) VALUES (?, ?, ?, ?, ?, ?, ?)";
        connection.query(
          insertQuery,
          [name, email, phone, joining_date, experience, department, position],
          (err, result) => {
            if (err) return handleError(res, err);

            // Get the newly created faculty
            connection.query(
              "SELECT * FROM faculty WHERE id = ?",
              [result.insertId],
              (err, newFaculty) => {
                if (err) return handleError(res, err);

                res.status(201).json({
                  success: true,
                  message: "Faculty added successfully",
                  data: newFaculty[0],
                });
              },
            );
          },
        );
      },
    );
  } catch (error) {
    handleError(res, error);
  }
});

// PUT endpoint to update a faculty
app.put("/api/faculties/:id", (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      joining_date,
      experience,
      department,
      position,
    } = req.body;
    const facultyId = req.params.id;

    // Basic validation
    if (!name || !email || !joining_date || !department || !position) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide name, email, joining date, department, and position",
      });
    }

    // Check if faculty exists
    connection.query(
      "SELECT id FROM faculty WHERE id = ?",
      [facultyId],
      (err, existingFaculty) => {
        if (err) return handleError(res, err);

        if (existingFaculty.length === 0) {
          return res.status(404).json({
            success: false,
            message: "Faculty not found",
          });
        }

        // Check if email is already used by another faculty
        connection.query(
          "SELECT id FROM faculty WHERE email = ? AND id != ?",
          [email, facultyId],
          (err, emailExists) => {
            if (err) return handleError(res, err);

            if (emailExists.length > 0) {
              return res.status(400).json({
                success: false,
                message: "Email already in use by another faculty",
              });
            }

            // Update the faculty
            const updateQuery =
              "UPDATE faculty SET name = ?, email = ?, phone = ?, joining_date = ?, experience = ?, department = ?, position = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?";
            connection.query(
              updateQuery,
              [
                name,
                email,
                phone,
                joining_date,
                experience,
                department,
                position,
                facultyId,
              ],
              (err, result) => {
                if (err) return handleError(res, err);

                // Get the updated faculty
                connection.query(
                  "SELECT * FROM faculty WHERE id = ?",
                  [facultyId],
                  (err, updatedFaculty) => {
                    if (err) return handleError(res, err);

                    res.status(200).json({
                      success: true,
                      message: "Faculty updated successfully",
                      data: updatedFaculty[0],
                    });
                  },
                );
              },
            );
          },
        );
      },
    );
  } catch (error) {
    handleError(res, error);
  }
});

// DELETE endpoint to remove a faculty by ID
app.delete("/api/faculties/:id", (req, res) => {
  try {
    const facultyId = req.params.id;

    // Check if faculty exists before attempting to delete
    connection.query(
      "SELECT id FROM faculty WHERE id = ?",
      [facultyId],
      (err, existingFaculty) => {
        if (err) return handleError(res, err);

        if (existingFaculty.length === 0) {
          return res.status(404).json({
            success: false,
            message: "Faculty not found",
          });
        }

        // Delete the faculty
        const deleteQuery = "DELETE FROM faculty WHERE id = ?";
        connection.query(deleteQuery, [facultyId], (err, result) => {
          if (err) return handleError(res, err);

          // Check if any rows were affected
          if (result.affectedRows === 0) {
            return res.status(404).json({
              success: false,
              message: "Faculty could not be deleted",
            });
          }

          res.status(200).json({
            success: true,
            message: "Faculty deleted successfully",
            data: {
              id: facultyId,
              affectedRows: result.affectedRows,
            },
          });
        });
      },
    );
  } catch (error) {
    handleError(res, error);
  }
});

// GET endpoint to retrieve all admission forms
app.get("/api/admission-forms", (req, res) => {
  try {
    const query = "SELECT * FROM admission_forms";

    connection.query(query, (err, results) => {
      if (err) return handleError(res, err);

      res.status(200).json({
        success: true,
        count: results.length,
        data: results,
      });
    });
  } catch (error) {
    handleError(res, error);
  }
});

// GET endpoint to retrieve admission forms by status
app.get("/api/admission-forms/status/:status", (req, res) => {
  try {
    const { status } = req.params;

    // Validate status value
    if (!["pending", "accepted", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value. Must be pending, accepted, or rejected",
      });
    }

    const query = "SELECT * FROM admission_forms WHERE status = ?";

    connection.query(query, [status], (err, results) => {
      if (err) return handleError(res, err);

      res.status(200).json({
        success: true,
        count: results.length,
        data: results,
      });
    });
  } catch (error) {
    handleError(res, error);
  }
});

// GET endpoint to retrieve a single admission form by ID
app.get("/api/admission-forms/:id", (req, res) => {
  try {
    const query = "SELECT * FROM admission_forms WHERE id = ?";

    connection.query(query, [req.params.id], (err, results) => {
      if (err) return handleError(res, err);

      if (results.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Admission form not found",
        });
      }

      res.status(200).json({
        success: true,
        data: results[0],
      });
    });
  } catch (error) {
    handleError(res, error);
  }
});

// POST endpoint to create a new admission form
// POST endpoint to create a new admission form
app.post("/api/admission-forms", (req, res) => {
  try {
    const {
      applicant_name,
      address,
      mobile_number,
      email,
      academic_year,
      date_of_birth,
      gender,
      course_applied,
      previous_education,
      status,
    } = req.body;

    // Basic validation
    if (
      !applicant_name ||
      !address ||
      !mobile_number ||
      !email ||
      !academic_year ||
      !date_of_birth ||
      !gender ||
      !course_applied
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    // Validate status if provided
    if (status && !["pending", "accepted", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value. Must be pending, accepted, or rejected",
      });
    }

    // Check if email already exists - Add explicit check for email value
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    connection.query(
      "SELECT id FROM admission_forms WHERE email = ?",
      [email],
      (err, existingForms) => {
        if (err) return handleError(res, err);

        if (existingForms.length > 0) {
          return res.status(400).json({
            success: false,
            message: "An application with this email already exists",
          });
        }

        // Insert the new admission form
        const insertQuery = `
              INSERT INTO admission_forms
              (applicant_name, address, mobile_number, email, academic_year, date_of_birth, gender, course_applied, previous_education, status)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `;

        // If status is not provided, MySQL will use the default 'pending'
        const statusValue = status || "pending";

        connection.query(
          insertQuery,
          [
            applicant_name,
            address,
            mobile_number,
            email,
            academic_year,
            date_of_birth,
            gender,
            course_applied,
            previous_education,
            statusValue,
          ],
          (err, result) => {
            if (err) return handleError(res, err);

            // Get the newly created admission form
            connection.query(
              "SELECT * FROM admission_forms WHERE id = ?",
              [result.insertId],
              (err, newForm) => {
                if (err) return handleError(res, err);

                res.status(201).json({
                  success: true,
                  message: "Admission form submitted successfully",
                  data: newForm[0],
                });
              },
            );
          },
        );
      },
    );
  } catch (error) {
    handleError(res, error);
  }
});

// PUT endpoint to update an admission form
app.put("/api/admission-forms/:id", (req, res) => {
  try {
    const {
      applicant_name,
      address,
      mobile_number,
      email,
      academic_year,
      date_of_birth,
      gender,
      course_applied,
      previous_education,
      status,
    } = req.body;
    const formId = req.params.id;

    // Basic validation
    if (
      !applicant_name ||
      !address ||
      !mobile_number ||
      !email ||
      !academic_year ||
      !date_of_birth ||
      !gender ||
      !course_applied
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    // Validate status
    if (!status || !["pending", "accepted", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value. Must be pending, accepted, or rejected",
      });
    }

    // Check if form exists
    connection.query(
      "SELECT id FROM admission_forms WHERE id = ?",
      [formId],
      (err, existingForm) => {
        if (err) return handleError(res, err);

        if (existingForm.length === 0) {
          return res.status(404).json({
            success: false,
            message: "Admission form not found",
          });
        }

        // Check if email is already used by another form
        connection.query(
          "SELECT id FROM admission_forms WHERE email = ? AND id != ?",
          [email, formId],
          (err, emailExists) => {
            if (err) return handleError(res, err);

            if (emailExists.length > 0) {
              return res.status(400).json({
                success: false,
                message: "Email already in use by another application",
              });
            }

            // Update the admission form
            const updateQuery = `
          UPDATE admission_forms 
          SET applicant_name = ?, 
              address = ?, 
              mobile_number = ?, 
              email = ?, 
              academic_year = ?, 
              date_of_birth = ?, 
              gender = ?, 
              course_applied = ?, 
              previous_education = ?, 
              status = ?, 
              updated_at = CURRENT_TIMESTAMP 
          WHERE id = ?
        `;

            connection.query(
              updateQuery,
              [
                applicant_name,
                address,
                mobile_number,
                email,
                academic_year,
                date_of_birth,
                gender,
                course_applied,
                previous_education,
                status,
                formId,
              ],
              (err, result) => {
                if (err) return handleError(res, err);

                // Get the updated admission form
                connection.query(
                  "SELECT * FROM admission_forms WHERE id = ?",
                  [formId],
                  (err, updatedForm) => {
                    if (err) return handleError(res, err);

                    res.status(200).json({
                      success: true,
                      message: "Admission form updated successfully",
                      data: updatedForm[0],
                    });
                  },
                );
              },
            );
          },
        );
      },
    );
  } catch (error) {
    handleError(res, error);
  }
});

// PUT endpoint to update only the status of an admission form
app.put("/api/admission-forms/:id/status", (req, res) => {
  try {
    const { status } = req.body;
    const formId = req.params.id;

    // Validate status
    if (!status || !["pending", "accepted", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value. Must be pending, accepted, or rejected",
      });
    }

    // Check if form exists
    connection.query(
      "SELECT id FROM admission_forms WHERE id = ?",
      [formId],
      (err, existingForm) => {
        if (err) return handleError(res, err);

        if (existingForm.length === 0) {
          return res.status(404).json({
            success: false,
            message: "Admission form not found",
          });
        }

        // Update only the status
        const updateQuery =
          "UPDATE admission_forms SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?";

        connection.query(updateQuery, [status, formId], (err, result) => {
          if (err) return handleError(res, err);

          // Get the updated admission form
          connection.query(
            "SELECT * FROM admission_forms WHERE id = ?",
            [formId],
            (err, updatedForm) => {
              if (err) return handleError(res, err);

              res.status(200).json({
                success: true,
                message: `Application status updated to '${status}'`,
                data: updatedForm[0],
              });
            },
          );
        });
      },
    );
  } catch (error) {
    handleError(res, error);
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
