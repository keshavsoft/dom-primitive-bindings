import groupBindings from "./groupBindings.js";

const prepareBindings = (bindings, actions = {}) => {
  const configuredBindings = bindings.map((binding) => ({
    ...binding,
    action: actions[binding.action]
  }));

  return groupBindings(configuredBindings);
};

export default prepareBindings;
