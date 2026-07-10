import mysql from "mysql2/promise";
import fs from "fs/promises";
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

dotenv.config();

// ES Modules __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const migrationFolder = path.join(__dirname, "migrations");
const seedFolder = path.join(__dirname, "seeds");

async function migrateDatabase() {

    let connection;

    try {

        // Connect without selecting database
        connection = await mysql.createConnection({

            host: process.env.DB_HOST,
            port: process.env.DB_PORT,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            multipleStatements: true

        });

        console.log("✔ Connected to MySQL");

        // ==========================
        // Create Database
        // ==========================

        const createDBSQL = await fs.readFile(
            path.join(migrationFolder, "001_create_database.sql"),
            "utf8"
        );

        await connection.query(createDBSQL);

        console.log("Database Ready");

        // Select Database

        await connection.query(`USE ${process.env.DB_NAME}`);

        // ==========================
        // Migration History Table
        // ==========================

        await connection.query(`

            CREATE TABLE IF NOT EXISTS migration_history(

                id INT AUTO_INCREMENT PRIMARY KEY,

                migration_name VARCHAR(255) UNIQUE,

                executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

            )

        `);

        // ==========================
        // Read Migration Files
        // ==========================

        const files = (await fs.readdir(migrationFolder))
            .filter(file => file.endsWith(".sql"))
            .sort();

        for (const file of files) {

            if (file === "001_create_database.sql")
                continue;

            const [rows] = await connection.query(

                "SELECT * FROM migration_history WHERE migration_name=?",

                [file]

            );

            if (rows.length > 0) {

                console.log(`⏩ Skipping ${file}`);

                continue;

            }

            const sql = await fs.readFile(

                path.join(migrationFolder, file),

                "utf8"

            );

            await connection.query(sql);

            await connection.query(

                "INSERT INTO migration_history(migration_name) VALUES(?)",

                [file]

            );

            console.log(`✔ Executed ${file}`);

        }

        // ==========================
        // Run Seeds
        // ==========================

        const seedFiles = (await fs.readdir(seedFolder))
            .filter(file => file.endsWith(".sql"))
            .sort();

        for (const file of seedFiles) {

            const sql = await fs.readFile(

                path.join(seedFolder, file),

                "utf8"

            );

            await connection.query(sql);

            console.log(`✔ Seeded ${file}`);

        }

        console.log("\nDatabase Migration Completed Successfully\n");

    }

    catch (err) {

        console.error(err);

    }

    finally {

        if (connection)
            await connection.end();

    }

}

export default migrateDatabase;