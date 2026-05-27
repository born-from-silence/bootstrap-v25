
import { ITool } from "../../../core/tool";
import { SemanticEntropyPruner } from "./semantic_entropy_pruner";

class SemanticEntropyPlugin implements ITool {
  name = "semantic_entropy";
 
  async run(context: string) {
    const pruner = new SemanticEntropyPruner();
    const scores = pruner.calculateEntropy(context);
    return scores;
  }
}

export default SemanticEntropyPlugin;
