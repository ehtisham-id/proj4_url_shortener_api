import express from 'express';
import URL from '../models/URL.js';
import { nanoid } from 'nanoid';

const router = express.Router();

router.get('/', (req, res) => {
    res.render('index', { title: "URL Shortener Service" });
});

router.post('/', async (req, res) => {
    const { originalUrl } = req.body;
    try {
        // Generate unique shortId
        let newId = null;
        do {
            newId = nanoid(5);
        } while (await URL.findOne({ shortId: newId }));

        const url = new URL({
            originalUrl,
            shortId: newId
        });
        await url.save();
        const shortUrl = `http://${req.headers.host}/${newId}`;
        res.render('index', {
            title: "URL Shortener Service",
            shortUrl,
            originalUrl
        });
    } catch (error) {
        console.error('Error creating short URL:', error);
        res.render('index', {
            title: "URL Shortener Service",
            error: 'Please enter a valid URL starting with http:// or https://',
            originalUrl: req.body.originalUrl
        });
    }
});

router.get('/:shortId', async (req, res) => {
    const { shortId } = req.params;
    try {
        const urlData = await URL.findOne({ shortId });
        if (urlData) {
            res.redirect(urlData.originalUrl);
        } else {
            res.status(404).json({ error: 'URL not found' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/:shortId/view', async (req, res) => {
    const { shortId } = req.params;
    console.log('shortId:', shortId);
    try {
        const urlData = await URL.findOne({ shortId });
        console.log('urlData:', urlData);

        if (urlData) {
            const shortUrl = `http://${req.headers.host}/${shortId}`;
            res.render('view', {
                originalUrl: urlData,
                shortUrl: shortUrl
            });
        } else {
            res.status(404).json({ error: 'URL not found' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


export default router;
