const dispatchEvent = ({ bindings, event }) => {
  for (const binding of bindings) {
    binding.action(event);
  }
};

export default dispatchEvent;
