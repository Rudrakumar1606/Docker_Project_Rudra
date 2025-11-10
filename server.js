const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');

dotenv.config();
const app = express();

app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));

// ✅ Connect to MongoDB
mongoose.connect(process.env.MONGO_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB connected'))
.catch(err => console.log('❌ MongoDB connection error:', err));

// ✅ Define schema and model
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  interests: String,
  image: String
});
const User = mongoose.model('User', userSchema);

// ✅ Create sample user if collection is empty
(async () => {
  const count = await User.countDocuments();
  if (count === 0) {
    await User.create({
      name: 'Anna Smith',
      email: 'anna.smith@example.com',
      interests: 'coding',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9'
    });
    console.log('👩‍💻 Sample user inserted');
  }
})();

// ✅ Route: show profile
app.get('/', async (req, res) => {
  const user = await User.findOne();
  res.render('index', { user });
});

// ✅ Route: update profile (save to MongoDB)
app.post('/update', async (req, res) => {
  const { name, email, interests } = req.body;
  const image = "https://images.unsplash.com/photo-1517841905240-472988babdf9";
  await User.updateOne({}, { name, email, interests, image });
  const updatedUser = await User.findOne();
  res.render('index', { user: updatedUser });
});

app.listen(3000, () => console.log('🚀 Server running on http://localhost:3000'));
