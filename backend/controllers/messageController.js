const Message = require('../models/message');

exports.sendMessage = async (req, res) => {
  const message = new Message({ ...req.body, sender: req.user._id });
  await message.save();
  res.status(201).json(message);
};

exports.getMessages = async (req, res) => {
  const messages = await Message.find({ contract: req.params.contractId }).populate('sender', 'name');
  res.json(messages);
};