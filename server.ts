import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { db } from './server/database.ts';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parser limit increased for base64 uploads
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ limit: '50mb', extended: true }));

  // Mock JWT secret/auth middleware
  const adminSecret = 'benim-luxury-secret-2026';

  function authenticateAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Unauthorized: Missing or invalid token' });
    }
    const token = authHeader.split(' ')[1];
    try {
      // Decode the basic token mockup (e.g. email:role:timestamp signed with our secret)
      const decodedStr = Buffer.from(token, 'base64').toString('utf-8');
      const [email, role, timestamp] = decodedStr.split(':');
      if (role === 'admin' && email && timestamp) {
        next();
      } else {
        res.status(403).json({ error: 'Forbidden: Admin access required' });
      }
    } catch (e) {
      res.status(401).json({ error: 'Unauthorized: Token parsing failed' });
    }
  }

  // --- REST API ENDPOINTS ---

  // Auth login
  app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    const users = db.getState().users;
    const matchedUser = users.find((u) => u.email.toLowerCase() === email?.toLowerCase());

    if (matchedUser) {
      // Create a lightweight base64 token mockup
      const payload = `${matchedUser.email}:${matchedUser.role}:${Date.now()}`;
      const token = Buffer.from(payload).toString('base64');
      res.json({
        user: matchedUser,
        token: token,
      });
    } else {
      res.status(400).json({ error: 'Invalid email or password' });
    }
  });

  // Get full DB state (useful for visualizer, debugging, and stats)
  app.get('/api/state', (req, res) => {
    res.json(db.getState());
  });

  app.get('/api/db', (req, res) => {
    res.json(db.getState());
  });

  // Products endpoints
  app.get('/api/products', (req, res) => {
    res.json(db.getProducts());
  });

  app.post('/api/products', authenticateAdmin, (req, res) => {
    try {
      const newProduct = db.addProduct(req.body);
      res.status(214).json(newProduct);
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  });

  app.put('/api/products/:id', authenticateAdmin, (req, res) => {
    const updated = db.updateProduct(req.params.id, req.body);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: 'Product not found' });
    }
  });

  app.delete('/api/products/:id', authenticateAdmin, (req, res) => {
    const deleted = db.deleteProduct(req.params.id);
    if (deleted) {
      res.json({ success: true });
    } else {
      res.status(404).json({ error: 'Product not found' });
    }
  });

  // Inquiries endpoints
  app.get('/api/inquiries', (req, res) => {
    res.json(db.getInquiries());
  });

  app.post('/api/inquiries', (req, res) => {
    try {
      const newInquiry = db.addInquiry(req.body);
      res.status(214).json(newInquiry);
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  });

  app.put('/api/inquiries/:id/status', authenticateAdmin, (req, res) => {
    const { status, notes } = req.body;
    const updated = db.updateInquiryStatus(req.params.id, status, notes);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: 'Inquiry not found' });
    }
  });

  // Offers endpoints
  app.get('/api/offers', (req, res) => {
    res.json(db.getOffers());
  });

  app.post('/api/offers', authenticateAdmin, (req, res) => {
    const newOffer = db.addOffer(req.body);
    res.status(214).json(newOffer);
  });

  app.put('/api/offers/:id', authenticateAdmin, (req, res) => {
    const updated = db.updateOffer(req.params.id, req.body);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: 'Offer not found' });
    }
  });

  app.delete('/api/offers/:id', authenticateAdmin, (req, res) => {
    const deleted = db.deleteOffer(req.params.id);
    if (deleted) {
      res.json({ success: true });
    } else {
      res.status(404).json({ error: 'Offer not found' });
    }
  });

  // Videos endpoints
  app.get('/api/videos', (req, res) => {
    res.json(db.getVideos());
  });

  app.post('/api/videos', authenticateAdmin, (req, res) => {
    const newVideo = db.addVideo(req.body);
    res.status(214).json(newVideo);
  });

  app.put('/api/videos/:id', authenticateAdmin, (req, res) => {
    const updated = db.updateVideo(req.params.id, req.body);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: 'Video not found' });
    }
  });

  app.delete('/api/videos/:id', authenticateAdmin, (req, res) => {
    const deleted = db.deleteVideo(req.params.id);
    if (deleted) {
      res.json({ success: true });
    } else {
      res.status(404).json({ error: 'Video not found' });
    }
  });

  // Gallery endpoints
  app.get('/api/gallery', (req, res) => {
    res.json(db.getGallery());
  });

  app.post('/api/gallery', authenticateAdmin, (req, res) => {
    const newItem = db.addGalleryItem(req.body);
    res.status(214).json(newItem);
  });

  app.delete('/api/gallery/:id', authenticateAdmin, (req, res) => {
    const deleted = db.deleteGalleryItem(req.params.id);
    if (deleted) {
      res.json({ success: true });
    } else {
      res.status(404).json({ error: 'Gallery item not found' });
    }
  });

  // Testimonials endpoints
  app.get('/api/testimonials', (req, res) => {
    res.json(db.getTestimonials());
  });

  app.post('/api/testimonials', (req, res) => {
    const newTestimonial = db.addTestimonial(req.body);
    res.status(214).json(newTestimonial);
  });

  app.put('/api/testimonials/:id/approve', authenticateAdmin, (req, res) => {
    const { approved } = req.body;
    const success = db.approveTestimonial(req.params.id, approved);
    if (success) {
      res.json({ success: true });
    } else {
      res.status(404).json({ error: 'Testimonial not found' });
    }
  });

  app.delete('/api/testimonials/:id', authenticateAdmin, (req, res) => {
    const deleted = db.deleteTestimonial(req.params.id);
    if (deleted) {
      res.json({ success: true });
    } else {
      res.status(404).json({ error: 'Testimonial not found' });
    }
  });

  // FAQs endpoints
  app.get('/api/faqs', (req, res) => {
    res.json(db.getFAQs());
  });

  app.post('/api/faqs', authenticateAdmin, (req, res) => {
    const newFaq = db.addFAQ(req.body);
    res.status(214).json(newFaq);
  });

  app.put('/api/faqs/:id', authenticateAdmin, (req, res) => {
    const updated = db.updateFAQ(req.params.id, req.body);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: 'FAQ not found' });
    }
  });

  app.delete('/api/faqs/:id', authenticateAdmin, (req, res) => {
    const deleted = db.deleteFAQ(req.params.id);
    if (deleted) {
      res.json({ success: true });
    } else {
      res.status(404).json({ error: 'FAQ not found' });
    }
  });

  // Categories, Brands, Models
  app.get('/api/categories', (req, res) => res.json(db.getCategories()));
  app.post('/api/categories', authenticateAdmin, (req, res) => res.status(214).json(db.addCategory(req.body)));
  app.delete('/api/categories/:id', authenticateAdmin, (req, res) => res.json({ success: db.deleteCategory(req.params.id) }));

  app.get('/api/brands', (req, res) => res.json(db.getBrands()));
  app.post('/api/brands', authenticateAdmin, (req, res) => res.status(214).json(db.addBrand(req.body)));
  app.delete('/api/brands/:id', authenticateAdmin, (req, res) => res.json({ success: db.deleteBrand(req.params.id) }));

  app.get('/api/models', (req, res) => res.json(db.getModels()));
  app.post('/api/models', authenticateAdmin, (req, res) => res.status(214).json(db.addModel(req.body)));
  app.delete('/api/models/:id', authenticateAdmin, (req, res) => res.json({ success: db.deleteModel(req.params.id) }));

  // CMS Endpoints
  app.get('/api/cms', (req, res) => {
    res.json(db.getCMS());
  });

  app.put('/api/cms/homepage', authenticateAdmin, (req, res) => {
    const updated = db.updateHomepageCMS(req.body);
    res.json(updated);
  });

  app.put('/api/cms/about', authenticateAdmin, (req, res) => {
    const updated = db.updateAboutCMS(req.body);
    res.json(updated);
  });

  app.put('/api/cms/contact', authenticateAdmin, (req, res) => {
    const updated = db.updateContactCMS(req.body);
    res.json(updated);
  });

  app.put('/api/cms/seo', authenticateAdmin, (req, res) => {
    const updated = db.updateSEOCMS(req.body);
    res.json(updated);
  });

  // Mock upload endpoint to convert base64 image strings to simulated local static URLs
  app.post('/api/upload', authenticateAdmin, (req, res) => {
    const { file, name, type } = req.body;
    if (!file) {
      return res.status(400).json({ error: 'No file content uploaded' });
    }
    // We can simulate saving it and just return the base64 content or a placeholder URL.
    // Base64 storage is extremely lightweight and portable since it runs anywhere without file read/write permission issues!
    // To make sure it fits everywhere, returning the base64 data as the URL is fully operational and works perfectly inside client image srcs!
    res.json({
      url: file, // Works beautifully as <img src={url} />
      name: name || 'upload_file',
    });
  });

  // --- VITE AND SPA FALLBACK MIDDLEWARES ---

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Benim Seat Covers Server] running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start full-stack server:', err);
});
