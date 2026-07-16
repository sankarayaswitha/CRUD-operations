const { MongoClient } = require("mongodb");
const readline = require("readline");

// MongoDB Connection
const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

// Readline
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function main() {

    await client.connect();

    console.log("==================================");
    console.log("   MongoDB Connected Successfully");
    console.log("==================================");

    const db = client.db("CollegeDB");
    const students = db.collection("Students");

    menu(students);
}

// ---------------- MENU ----------------

function menu(students) {

    console.log("\n===== STUDENT MANAGEMENT =====");
    console.log("1. Insert Student");
    console.log("2. Display Students");
    console.log("3. Update Student");
    console.log("4. Delete Student");
    console.log("5. Exit");

    rl.question("\nEnter Your Choice : ", async (choice) => {

        switch(choice){

            case "1":
                insertStudent(students);
                break;

            case "2":
                displayStudents(students);
                break;

            case "3":
                updateStudent(students);
                break;

            case "4":
                deleteStudent(students);
                break;

            case "5":
                console.log("Application Closed");
                rl.close();
                await client.close();
                break;

            default:
                console.log("Invalid Choice");
                menu(students);

        }

    });

}

// ---------------- INSERT ----------------

function insertStudent(students){

    rl.question("Enter Name : ", (name)=>{

        rl.question("Enter Age : ", (age)=>{

            rl.question("Enter Branch : ", (branch)=>{

                rl.question("Enter City : ", async(city)=>{

                    await students.insertOne({

                        name:name,
                        age:Number(age),
                        branch:branch,
                        city:city

                    });

                    console.log("\nRecord Inserted Successfully");

                    menu(students);

                });

            });

        });

    });

}

// ---------------- DISPLAY ----------------

async function displayStudents(students){

    const data = await students.find().toArray();

    console.log("\n===== STUDENT RECORDS =====");

    console.table(data);

    menu(students);

}

// ---------------- UPDATE ----------------

function updateStudent(students){

    rl.question("Enter Student Name to Update : ", (name)=>{

        rl.question("Enter New City : ", async(city)=>{

            const result = await students.updateOne(

                {name:name},

                {
                    $set:{
                        city:city
                    }
                }

            );

            if(result.matchedCount>0)
                console.log("Record Updated Successfully");
            else
                console.log("Student Not Found");

            menu(students);

        });

    });

}

// ---------------- DELETE ----------------

function deleteStudent(students){

    rl.question("Enter Student Name to Delete : ", async(name)=>{

        const result = await students.deleteOne({

            name:name

        });

        if(result.deletedCount>0)
            console.log("Record Deleted Successfully");
        else
            console.log("Student Not Found");

        menu(students);

    });

}

main();
