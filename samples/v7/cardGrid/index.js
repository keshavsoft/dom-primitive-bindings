import bindings from "./bindings.json" with { type: "json" };
import actions from "./actions.js";
import { bindEvents } from "../../../docs/dist/v7/min.js";

bindEvents("card-container", bindings, actions);

