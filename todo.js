const fs = require('fs');
const filePath = "./tasks.json";

const loadTask = () => {
    try {
        const dataBuffer = fs.readFileSync(filePath);
        const dataJson = dataBuffer.toString();
        return JSON.parse(dataJson); // Fixed: JSON.parse
    } catch(error) {
        return [];
    }
}

const saveTasks = (tasks) => {
    const dataJson = JSON.stringify(tasks); // Fixed: JSON.stringify
    fs.writeFileSync(filePath, dataJson);
} 

const addTask = (task) => {
    const tasks = loadTask();
    tasks.push({task});
    saveTasks(tasks); // Fixed: saveTasks(tasks)
    console.log("task added", task);
}

const command = process.argv[2];
const argument = process.argv[3];

if(command === 'add') {
    addTask(argument); // Fixed: addTask
} else if(command === 'list') {
    listTask();
} else if(command === 'remove') {
    removeTask(parseInt(argument));
} else {
    console.log("command not found");
}