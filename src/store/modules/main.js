const state = {
  mainState: {},
};

const mutations = {
  SET_MAIN_STATE: (state, main) => {
    state.mainState = null;
    state.mainState = main;
  },
};

export default {
  namespaced: true,
  state,
  mutations,
};
