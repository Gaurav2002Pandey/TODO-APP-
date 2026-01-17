const Todo = require("../models/Todo");

// GET all todos
exports.getTodos = async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
};

// CREATE todo
exports.createTodo = async (req, res) => {
  const newTodo = await Todo.create({
    text: req.body.text,
  });
  res.json(newTodo);
};

// TOGGLE complete
exports.updateTodo = async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  todo.completed = !todo.completed;
  await todo.save();
  res.json(todo);
};

// DELETE todo
exports.deleteTodo = async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Todo deleted" });
};
