# ResearchConnect (first version)

An early version of ResearchConnect, built with Node.js, Express, EJS and MongoDB.

**The main, finished version is [Research-Connect](https://github.com/Fallin4uu/Research-Connect).** This one is kept for reference: it has the public pages, a contact form, and registration and login for each role. It has no dashboards.

## Run it

1. Install [Node.js](https://nodejs.org) 20 or newer and start [MongoDB](https://www.mongodb.com/try/download/community).
2. In this folder run `npm install`, then `npm start`.
3. Open http://localhost:3000.

It uses the database `mongodb://localhost:27017/researchconnect`. To use another one, set the `MONGODB_URI` environment variable. `PORT` changes the port.
