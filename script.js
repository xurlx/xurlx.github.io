/**
 * Link Indexer - Shared JavaScript
 * Handles API communication with Google Apps Script backend
 */

// const API_BASE_URL = window.location.origin + window.location.pathname;
const API_BASE_URL = "https://script.google.com/macros/s/AKfycbwdVfM88Dga4mjkjJi3z9cUMHPORFnwLCt3G8olM4T44PQxHw4DYOynVC1LAj5aIEdB/exec";

// Common functions for both pages
class API {
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
  }

  async request(endpoint, data = {}) {
    const url = new URL(this.baseUrl + endpoint);
    if (data && typeof data === 'object') {
      Object.keys(data).forEach(key => {
        const value = data[key];
        url.searchParams.set(key, typeof value === 'string' ? value : JSON.stringify(value));
      });
    }
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('API error: ' + response.statusText);
      return await response.json();
    } catch (err) {
      console.error('API request failed:', err);
      throw err;
    }
  }

  // Get all items
  async getAll(status = 'published') {
    const res = await this.request(`?action=getAll&status=${status}`);
    return res.items;
  }

  // Get single item
  async getItem(id) {
    const res = await this.request(`?action=get&id=${id}`);
    return res;
  }

  // Create new item
  async createItem(payload) {
    const res = await this.request('?action=create', { payload });
    return res;
  }

  // Update existing item
  async updateItem(payload) {
    const res = await this.request('?action=update', { payload });
    return res;
  }

  // Delete item
  async deleteItem(id) {
    const res = await this.request(`?action=delete&id=${id}`);
    return res;
  }

  // Save as draft
  async saveAsDraft(payload) {
    const res = await this.request('?action=saveDraft', { payload });
    return res;
  }

  // Submit draft
  async submitDraft(id) {
    const res = await this.request(`?action=submitDraft&id=${id}`);
    return res;
  }
}