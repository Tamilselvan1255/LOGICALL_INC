Setup instructions

Note: 
⦁	Find the Postman collection here (https://documenter.getpostman.com/view/30812756/2sB3Wk14Ve)

1. Clone the repository
     git clone https://github.com/Tamilselvan1255/LOGICALL_INC_BE
     cd https://github.com/Tamilselvan1255/LOGICALL_INC_BE
2. Install dependencies
     npm install
3. Configure the database
     Create a .env file in the project folder with the fields below:
      DB_HOST=localhost
      DB_USER=root
      DB_PASS=your_password
      DB_NAME=your_database
      DB_PORT=3306
      PORT=5000
4. Insert seed datas into the Database
     npm run seed
5. Run the server
     npm run dev

Database Schema / Migration

Table name: entries
⦁	    id	  INTEGER   Primary Key, Auto Increment
⦁	    title	  STRING    NOT NULL
⦁	    type	  ENUM	    'Movie' or 'TV Show', NOT NULL
⦁	    director	  STRING    NOT NULL
⦁	    budget	  STRING    NOT NULL
⦁	    location	  STRING    NOT NULL
⦁	    duration	  STRING    NOT NULL
⦁	    year	  STRING    NOT NULL
⦁	    isDeleted  BOOLEAN   Default: false
⦁	    createdAt  DATE	    Auto timestamp
⦁	    updatedAt  DATE	    Auto timestamp

Sequelize Migration / Sync
⦁	    Migration will be automatically done through the comment line: sequelize.sync({ alter: true }); 
