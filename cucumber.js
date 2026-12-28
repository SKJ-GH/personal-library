module.exports = {
  default: {
    paths: ['tests/e2e/features/**/*.feature'],
    require: ['tests/e2e/support/**/*.js', 'tests/e2e/step_definitions/**/*.js'],
    format: ['progress', 'html:reports/cucumber-report.html']
  }
};
