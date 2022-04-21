import decode from 'jwt-decode';
import { getSavedJobs } from './API';

class AuthService {
  getProfile() {
    return decode(this.getToken());
  }

  getUserRole() {
    let role = 'guest';
    if (this.loggedIn()) {
      role = this.getProfile().role;
    }
    return role;
  }

  loggedIn() {    
    // Checks if there is a saved token and it's still valid
    const token = this.getToken();
    return !!token && !this.isTokenExpired(token); // handwaiving here
  }

  isTokenExpired(token) {
    try {
      const decoded = decode(token);
      if (decoded.exp < Date.now() / 1000) {
        return true;
      } else return false;
    } catch (err) {
      return false;
    }
  }

  getToken() {
    return localStorage.getItem('id_token');
  }

  async login(idToken) {
    localStorage.setItem('id_token', idToken);
    if ( this.getUserRole() === 'candidate' ) {
      await this.refreshSavedJobs();
    }
    window.location.assign('/');
  }

  logout() {
    // Clear user token and profile data from localStorage
    localStorage.removeItem('id_token');
    localStorage.removeItem('savedJobs');
    window.location.assign('/landing-page');
  }

  async refreshSavedJobs() {
    const { user_id } = this.getProfile();
    const jobs = await getSavedJobs(user_id);
    const jobIDs = jobs.map(job => job.id);
    localStorage.setItem('savedJobs', JSON.stringify(jobIDs));
  }

  toggleSavedJob(jobID, action) {
    const savedJobs = this.getSavedJobIDs();
    if ( action === 'save' ) {
      savedJobs.push(jobID);
    } else {
      savedJobs.splice(savedJobs.indexOf(jobID), 1);
    }
    localStorage.setItem('savedJobs', JSON.stringify(savedJobs));
  }

  getSavedJobIDs() {
    return JSON.parse(localStorage.getItem('savedJobs')) || [];
  }
}

export default new AuthService();