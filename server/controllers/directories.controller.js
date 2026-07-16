import directories from "../model/directories.model.js";

const getAllUserDirectories = async (req, res) => {
  try {
    const directoriesList = await directories.find({ userId: req.params.id });
    if (!directoriesList) {
      return res.status(404).json({ message: "No directories found" });
    }
    res.status(200).json(directoriesList);
  } catch (error) {
    console.error("Error fetching directories:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const createDirectory = async (req, res) => {
  try {
    const newDirectoryData = req.body
    const searchedDirectory = await directories.findOne({ name: newDirectoryData.name, userId: newDirectoryData.userId });
    if (searchedDirectory) {
      return res.status(400).json({ message: "Directory with this name already exists" });
    }
    const newDirectory = await directories.create(newDirectoryData);
    if (!newDirectory) {
      return res
        .status(400)
        .json({ message: "Name are required" });
    }
    res.status(201).json(newDirectory);

  } catch (error) {
    console.error("Error creating directory:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const updateDirectory = async (req, res) => {
    try {
        const id = req.params.id;
        const updatedData = req.body;
        const updatedDirectory = await directories.findByIdAndUpdate(id, updatedData, { new: true });
        if (!updatedDirectory) {
            return res.status(404).json({ message: "Directory not found" });
        }
        res.status(200).json(updatedDirectory);
        
    } catch (error) {
        console.error("Error updating directory:", error);
        res.status(500).json({ message: "Internal server error" });
        
    }
}

const deleteDirectory = async (req, res) => {
    try {
        const { id: _id } = req.params;
        const deletedDirectory = await directories.findByIdAndDelete(_id);
        if (!deletedDirectory) {
            return res.status(404).json({ message: "Directory not found" });
        }
        res.status(200).json({ message: "Directory deleted successfully" });
        
    } catch (error) {
        console.error("Error deleting directory:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export {
  getAllUserDirectories,
  createDirectory,
  updateDirectory,
  deleteDirectory
};