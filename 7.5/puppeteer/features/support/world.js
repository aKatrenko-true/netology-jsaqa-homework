const { setWorldConstructor } = require('@cucumber/cucumber');

class CinemaWorld {
  constructor() {
    this.browser = null;
    this.page = null;
  }
}

setWorldConstructor(CinemaWorld);
