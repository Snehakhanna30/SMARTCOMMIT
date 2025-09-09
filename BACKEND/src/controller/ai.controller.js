// controller/ai.controller.js
const aiservice = require('../services/ai.services');

module.exports.getreview = async (req, res) => {
  const code = req.body.code;
  if (!code) {
    return res.status(400).send('`code` is required in JSON body');
  }

  try {
    const response = await aiservice(code);
    res.send(response);
  } catch (error) {
    console.error('AI service error:', error);
    res.status(500).send('Error generating response');
  }
};
//module.exports = { getreview };
