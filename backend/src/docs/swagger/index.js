const components = require('./components');
const paths = require('./paths');
const authSwagger = require('../../modules/auth/auth.swagger');

const openApiSpec = {
    openapi: '3.0.0',
    info: {
        title: 'AutoWash Pro API',
        version: '1.0.0',
        description: 'Smart Automated Car Wash Management System with Advance Booking and Loyalty Program',
    },
    servers: [
        {
            url: 'http://localhost:5000/api/v1',
            description: 'Local development server',
        },
    ],
    tags: [
        ...authSwagger.tags,
    ],
    paths,
    components: {
        ...components,
        schemas: {
            ...components.schemas,
            ...authSwagger.schemas,
        },
    },
};

module.exports = openApiSpec;