const mongoos = require('mongoose');

const taskSchema = new mongoos.Schema({
    title : { type: String , required: true },
    description : { type: String , required: false},
    completed : { type: Boolean , default: false} 
});

module.exports = mongoos.model('Task', taskSchema);