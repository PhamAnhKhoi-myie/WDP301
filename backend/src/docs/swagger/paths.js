const authSwagger = require('../../modules/auth/auth.swagger');

const paths = {
    ...authSwagger.paths,
};

module.exports = paths;