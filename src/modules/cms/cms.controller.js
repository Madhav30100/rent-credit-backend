const { SiteSetting, Page, Faq } = require('./cms.model');

const getSettings = async (req, res) => {
  try {
    const settings = await SiteSetting.findOne();
    res.status(200).json(settings || {});
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

const getPageBySlug = async (req, res) => {
  try {
    const page = await Page.findOne({ slug: req.params.slug, status: 'published' });
    if (!page) return res.status(404).json({ error: 'Page not found' });
    res.status(200).json(page);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

const getFaqs = async (req, res) => {
  try {
    const faqs = await Faq.find({ status: 'published' }).sort({ order: 1 });
    res.status(200).json(faqs);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

const upsertPage = async (req, res) => {
  try {
    const { slug } = req.params;
    const page = await Page.findOneAndUpdate(
      { slug },
      { ...req.body, slug },
      { new: true, upsert: true, runValidators: true }
    );
    res.status(200).json(page);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

const upsertSettings = async (req, res) => {
  try {
    const settings = await SiteSetting.findOneAndUpdate(
      {},
      { $set: req.body},
      { new: true, upsert: true, runValidators: true }
    );
    res.status(200).json(settings);
  } catch (e) {
    console.log("SETTINGS UPSERT ERROR:", e);
    res.status(400).json({ error: e.message });
  }
};

const createFaq = async (req, res) => {
  try {
    const faq = await Faq.create(req.body);
    res.status(201).json(faq);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

const deleteFaq = async (req, res) => {
  try {
    await Faq.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'FAQ deleted' });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

module.exports = {
  getSettings,
  getPageBySlug,
  getFaqs,
  upsertPage,
  upsertSettings,
  createFaq,
  deleteFaq
};