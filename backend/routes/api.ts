import express, { Request, Response } from 'express';
import { Contact } from '../models/Contact';
import { Portfolio } from '../models/Portfolio';
import { Service } from '../models/Service';
import { Testimonial } from '../models/Testimonial';

const router = express.Router();

// ============= CONTACT ROUTES =============
// POST - Create a new contact message
router.post('/contact', async (req: Request, res: Response) => {
  try {
    const { name, email, phone, message } = req.body;

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: name, email, message',
      });
    }

    const contact = new Contact({ name, email, phone, message });
    await contact.save();

    res.status(201).json({
      success: true,
      message: 'Contact message saved successfully',
      data: contact,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

// GET - Retrieve all contact messages
router.get('/contact', async (req: Request, res: Response) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// GET - Get single contact message
router.get('/contact/:id', async (req: Request, res: Response) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found' });
    }
    res.json({ success: true, data: contact });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE - Delete a contact message
router.delete('/contact/:id', async (req: Request, res: Response) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found' });
    }
    res.json({ success: true, message: 'Contact deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============= PORTFOLIO ROUTES =============
// POST - Create portfolio project
router.post('/portfolio', async (req: Request, res: Response) => {
  try {
    const { title, description, category, image, link, technologies } = req.body;

    if (!title || !description || !category || !image) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    const portfolio = new Portfolio({
      title,
      description,
      category,
      image,
      link,
      technologies: technologies || [],
    });

    await portfolio.save();
    res.status(201).json({
      success: true,
      message: 'Portfolio project created',
      data: portfolio,
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// GET - Get all portfolio projects
router.get('/portfolio', async (req: Request, res: Response) => {
  try {
    const portfolios = await Portfolio.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: portfolios.length,
      data: portfolios,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET - Get portfolio by category
router.get('/portfolio/category/:category', async (req: Request, res: Response) => {
  try {
    const portfolios = await Portfolio.find({ category: req.params.category });
    res.json({
      success: true,
      count: portfolios.length,
      data: portfolios,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET - Get single portfolio project
router.get('/portfolio/:id', async (req: Request, res: Response) => {
  try {
    const portfolio = await Portfolio.findById(req.params.id);
    if (!portfolio) {
      return res.status(404).json({ success: false, message: 'Portfolio not found' });
    }
    res.json({ success: true, data: portfolio });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// PUT - Update portfolio project
router.put('/portfolio/:id', async (req: Request, res: Response) => {
  try {
    const portfolio = await Portfolio.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!portfolio) {
      return res.status(404).json({ success: false, message: 'Portfolio not found' });
    }
    res.json({ success: true, message: 'Portfolio updated', data: portfolio });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// DELETE - Delete portfolio project
router.delete('/portfolio/:id', async (req: Request, res: Response) => {
  try {
    const portfolio = await Portfolio.findByIdAndDelete(req.params.id);
    if (!portfolio) {
      return res.status(404).json({ success: false, message: 'Portfolio not found' });
    }
    res.json({ success: true, message: 'Portfolio deleted' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============= SERVICE ROUTES =============
// POST - Create service
router.post('/service', async (req: Request, res: Response) => {
  try {
    const { title, description, icon, features } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: 'Title and description are required',
      });
    }

    const service = new Service({
      title,
      description,
      icon,
      features: features || [],
    });

    await service.save();
    res.status(201).json({
      success: true,
      message: 'Service created',
      data: service,
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// GET - Get all services
router.get('/service', async (req: Request, res: Response) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: services.length,
      data: services,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET - Get single service
router.get('/service/:id', async (req: Request, res: Response) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }
    res.json({ success: true, data: service });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// PUT - Update service
router.put('/service/:id', async (req: Request, res: Response) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }
    res.json({ success: true, message: 'Service updated', data: service });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// DELETE - Delete service
router.delete('/service/:id', async (req: Request, res: Response) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }
    res.json({ success: true, message: 'Service deleted' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============= TESTIMONIAL ROUTES =============
// POST - Create testimonial
router.post('/testimonial', async (req: Request, res: Response) => {
  try {
    const { name, role, company, testimonial, avatar, rating } = req.body;

    if (!name || !role || !company || !testimonial || !rating) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    const newTestimonial = new Testimonial({
      name,
      role,
      company,
      testimonial,
      avatar,
      rating,
    });

    await newTestimonial.save();
    res.status(201).json({
      success: true,
      message: 'Testimonial created',
      data: newTestimonial,
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// GET - Get all testimonials
router.get('/testimonial', async (req: Request, res: Response) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: testimonials.length,
      data: testimonials,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET - Get single testimonial
router.get('/testimonial/:id', async (req: Request, res: Response) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    if (!testimonial) {
      return res.status(404).json({ success: false, message: 'Testimonial not found' });
    }
    res.json({ success: true, data: testimonial });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// PUT - Update testimonial
router.put('/testimonial/:id', async (req: Request, res: Response) => {
  try {
    const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!testimonial) {
      return res.status(404).json({ success: false, message: 'Testimonial not found' });
    }
    res.json({ success: true, message: 'Testimonial updated', data: testimonial });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// DELETE - Delete testimonial
router.delete('/testimonial/:id', async (req: Request, res: Response) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
    if (!testimonial) {
      return res.status(404).json({ success: false, message: 'Testimonial not found' });
    }
    res.json({ success: true, message: 'Testimonial deleted' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============= HEALTH CHECK =============
router.get('/health', (req: Request, res: Response) => {
  res.json({ success: true, message: 'API is running' });
});

export default router;
