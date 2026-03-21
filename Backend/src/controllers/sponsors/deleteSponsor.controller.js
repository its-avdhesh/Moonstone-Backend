const Sponsor = require("../../models/sponsers.model");

const deleteSponsor = async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!id) {
      return res.status(400).json({ message: "Please provide sponsor ID" });
    }

    const sponsor = await Sponsor.findById(id);
    
    if (!sponsor) {
      return res.status(404).json({ message: "Sponsor not found" });
    }

    await Sponsor.findByIdAndDelete(id);
    
    return res.status(200).json({ 
      message: "Sponsor deleted successfully",
      sponsor: sponsor
    });
    
  } catch (error) {
    return res.status(500).json({ 
      message: "Internal server error",
      error: error.message 
    });
  }
};

module.exports = deleteSponsor;