const express = require('express');
const express = require('express');

module.exports = (app) => {
    app.use(express.json());
    app.use('/amaral', amaralRouter);
};