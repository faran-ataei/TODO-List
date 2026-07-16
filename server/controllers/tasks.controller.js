import todos from "../model/todos.model.js";

const getAllTodos = async (req, res) => {
    try {
        const allTodos = await todos.find();
        if (!allTodos) {
            return res.status(404).json({ message: "No todos found" });
        }
        res.status(200).json(allTodos);
                
    } catch (error) {
        console.error("Error fetching todos:", error);
        res.status(500).json({ message: "Error fetching todos" });
    }
};

const getSomeDirectoryTodos = async (req, res) => {
    try {
        const { dirId } = req.params;
        const directoryTodos = await todos.find({ directory: dirId });
        if (!directoryTodos) {
            return res.status(404).json({ message: "No directory todos found" });
        }
        res.status(200).json(directoryTodos);
        
    } catch (error) {
        console.error("Error fetching directory todos:", error);
        res.status(500).json({ message: "Error fetching directory todos" });
    }
};

const createTodo = async (req, res) => {
    try {
        const newTodoData = req.body;
        const newTodo = await todos.create(newTodoData);
        if (!newTodo) {
            return res.status(400).json({ message: "Error creating todo" });
        }
        res.status(201).json(newTodo);
    } catch (error) {
        console.error("Error creating todo:", error);
        res.status(500).json({ message: "Error creating todo" });
    }
};

const updateTodo = async (req, res) => {
    try {
        const id = req.params.id;
        const updatedData = req.body;
        const updatedTodo = await todos.findByIdAndUpdate(id, updatedData, { new: true });
        if (!updatedTodo) {
            return res.status(404).json({ message: "Todo not found" });
        }
        res.status(200).json(updatedTodo);
    } catch (error) {
        console.error("Error updating todo:", error);
        res.status(500).json({ message: "Error updating todo" });
    }
};

const deleteTodo = async (req, res) => {
    try {
        const id = req.params.id;
        const deletedTodo = await todos.findByIdAndDelete(id);
        if (!deletedTodo) {
            return res.status(404).json({ message: "Todo not found" });
        }
        res.status(200).json({ message: "Todo deleted successfully" });
    } catch (error) {
        console.error("Error deleting todo:", error);
        res.status(500).json({ message: "Error deleting todo" });
    }
};

export {
  getAllTodos,
  getSomeDirectoryTodos,
  createTodo,
  updateTodo,
  deleteTodo,
};