import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { db } from './lib/db.js'

import servicesRouter from './routes/services.js'
import portfolioRouter from './routes/portfolio.js'
import testimonialsRouter from './routes/testimonials.js'
import contactRouter from './routes/contact.js'

// ── Environment validation ──
const isProd = process.env.PROD === 'true'
const hasMongoUri = !!process.env.MONGODB_URI
console.log('[server] Environment:')
console.log('  PROD (deployment tier):', isProd ? '✓ true' : '✗ false (dev/preview)')
console.log('  MONGODB_URI:', hasMongoUri ? '✓ configured' : '✗ not set (in-memory DB)')
if (isProd && !hasMongoUri) {
  console.warn('[server] ⚠ PROD=true but MONGODB_URI is not set — using in-memory storage')
}

const app = express()
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3001

app.use(cors({ origin: '*' }))
app.use(express.json())

// ── Request logging ──
app.use((req, res, next) => {
  const start = Date.now()
  res.on('finish', () => {
    console.log(`[api] ${req.method} ${req.path} → ${res.statusCode} (${Date.now() - start}ms)`)
  })
  next()
})

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', db: db.isProduction() ? 'mongodb' : 'in-memory' })
})

// --- Add your API routes below ---
app.use('/api/services', servicesRouter)
app.use('/api/portfolio', portfolioRouter)
app.use('/api/testimonials', testimonialsRouter)
app.use('/api/contact', contactRouter)

// ── Error handler ──
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('[server] Error:', err.message)
  res.status(500).json({ error: 'Internal server error' })
})

// ── Seed Database if empty ──
const seedDatabase = async () => {
  const servicesCount = await db.collection('services').find();
  if (servicesCount.length === 0) {
    const initialServices = [
      {
        title: 'Cloud Infrastructure',
        description: 'Scalable and secure cloud solutions tailored to streamline your business operations and reduce costs.',
        icon: 'Cloud',
      },
      {
        title: 'Cybersecurity',
        description: 'Robust security frameworks designed to protect your sensitive data and ensure regulatory compliance.',
        icon: 'Shield',
      },
      {
        title: 'Custom Software',
        description: 'Bespoke web and mobile applications engineered to solve complex business challenges.',
        icon: 'Code',
      },
      {
        title: 'IT Strategy Consulting',
        description: 'Expert guidance to align your technology initiatives with your overarching business objectives.',
        icon: 'Zap',
      }
    ];
    for (const s of initialServices) await db.collection('services').insertOne(s);
  }

  const portfolioCount = await db.collection('portfolio').find();
  if (portfolioCount.length === 0) {
    const initialPortfolio = [
      {
        title: 'FinTech Dashboard',
        description: 'A comprehensive analytics platform enabling real-time financial tracking and reporting.',
        imageUrl: 'https://placehold.co/600x400/8a2be2/ffffff?text=FinTech+Dashboard',
      },
      {
        title: 'Healthcare CRM',
        description: 'A HIPAA-compliant customer relationship management system for medical professionals.',
        imageUrl: 'https://placehold.co/600x400/475569/ffffff?text=Healthcare+CRM',
      },
      {
        title: 'Global E-Commerce',
        description: 'High-availability scalable e-commerce infrastructure supporting global transactions.',
        imageUrl: 'https://placehold.co/600x400/8a2be2/ffffff?text=E-Commerce',
      }
    ];
    for (const p of initialPortfolio) await db.collection('portfolio').insertOne(p);
  }

  const testimonialsCount = await db.collection('testimonials').find();
  if (testimonialsCount.length === 0) {
    const initialTestimonials = [
      {
        author: 'Sarah Jenkins',
        company: 'Nexus Finance',
        text: 'TechConnect completely transformed our IT infrastructure. Their cloud migration strategy saved us over 30% in operational costs.',
      },
      {
        author: 'David Chen',
        company: 'HealthPlus Inc.',
        text: 'Professional, responsive, and incredibly knowledgeable. The custom CRM they built for us has revolutionized how we handle patient data.',
      },
      {
        author: 'Marcus Thorne',
        company: 'Global Retail Corp',
        text: 'When we faced a critical security vulnerability, TechConnect stepped in and fortified our systems without any downtime. Truly exceptional service.',
      }
    ];
    for (const t of initialTestimonials) await db.collection('testimonials').insertOne(t);
  }
};

app.listen(PORT, async () => {
  console.log(`[server] API server running on http://localhost:${PORT}`)
  console.log(`[server] DB mode: ${db.isProduction() ? 'MongoDB' : 'In-memory'}`)
  try {
    await seedDatabase();
    console.log('[server] Database seeded successfully')
  } catch (err) {
    console.error('[server] Database seeding failed:', err)
  }
})

export { app, db }