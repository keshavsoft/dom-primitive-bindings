const sampleContainer = () => "app";
const sampleBindings = () => [
  { event: "click", action: "handleClick" }
];
const sampleActions = () => ({ handleClick: () => {} });
const sample = () => ({
  containerOrId: sampleContainer(),
  bindings: sampleBindings(),
  actions: sampleActions()
});
export { sample, sampleContainer, sampleBindings, sampleActions };
export default sample;
