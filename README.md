# RAG retrieval evaluation with precision and recall at K

**[Try the live demo →](https://onchainalpha.github.io/rag-retrieval-evaluation/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

A search for workshop accessibility returns seven documents. Move the cutoff to see how much useful evidence reaches the answer and how much irrelevant text comes with it.

![Two of the first three documents are relevant and a captioning guide at rank six is missed.](preview.png)

## Try it in your browser

The fictional query asks how accessible a workshop is. The relevant documents cover the entrance, seating and live captions. They appear at ranks 1, 3 and 6.

| K | Relevant in top K | Precision | Recall |
| ---: | ---: | ---: | ---: |
| 1 | 1 | 100% | 33.3% |
| 3 | 2 | 66.7% | 66.7% |
| 6 | 3 | 50% | 100% |

Choose **Try six**. The captioning guide now reaches the answer, but half of the retrieved documents are irrelevant. Precision divides the hit count by K. Recall divides the same count by all relevant documents in the labeled collection.

Uncheck every relevant document. Precision becomes zero and recall becomes undefined because its denominator is zero. Select **Reset** to restore the labels.

This offline retrieval-augmented generation example uses a fixed ranking and editable binary judgments. It measures retrieval for one fictional query. It does not evaluate answer quality or contact a model.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { evaluate, documents } = require("./model.js");
const labels = documents.map(([, relevant]) => relevant);
const result = evaluate(labels, 6);
console.log(result.precision, result.recall); // 0.5 1
```

[Download the demo](https://github.com/OnchainAlpha/rag-retrieval-evaluation/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20rag-retrieval-evaluation) to request access. Mention `rag-retrieval-evaluation` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
