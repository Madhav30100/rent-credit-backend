const mongoose = require('mongoose');

const siteSettingSchema = new mongoose.Schema({
  companyName: { type: String, default: 'Kirovva' },
  tagline: { type: String, default: 'Pay Rent. Build Credit History. Earn Rewards.' },
  email: String,
  phone: String,
  address: String,
  logoUrl: String,
  socialLinks: {
    linkedin: String,
    instagram: String,
    twitter: String
  }
}, { timestamps: true });

const pageSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  sections: [{ heading: String, body: String, imageUrl: String }],
  seoTitle: String,
  seoDescription: String,
  status: { type: String, enum: ['draft', 'published'], default: 'published' }
}, { timestamps: true });

const faqSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
  category: String,
  order: { type: Number, default: 0 },
  status: { type: String, enum: ['draft', 'published'], default: 'published' }
}, { timestamps: true });

module.exports = {
  SiteSetting: mongoose.model('SiteSetting', siteSettingSchema),
  Page: mongoose.model('Page', pageSchema),
  Faq: mongoose.model('Faq', faqSchema)
};