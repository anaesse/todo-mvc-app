module.exports = {


  friendlyName: 'View todos',


  description: 'Display "Todos" page.',


  exits: {

    success: {
      viewTemplatePath: 'pages/todo/todos'
    }

  },


  fn: async function () {

    // Respond with view.
    return {};

  }


};
