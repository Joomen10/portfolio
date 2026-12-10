// Public summaries of the two LLUS NYU × NXN Labs collaborations.
// Source: shared project notes; team results are not individual performance claims.
export const featuredProjects = [
  {
    id: "nxn-clothing-matchmaking",
    Logo: "/logos/nxn.png",
    Title: "NxN Labs — Clothing Matchmaking",
    Img: "/projects/nxn-matchmaking.svg",
    Description: "A team research prototype that recommends complementary clothing to complete an outfit. Built around Fashion-SigLIP embeddings and outfit-context modeling, with a web interface for exploring a fashion catalog and assembling looks.",
    TechStack: ["Python", "Fashion-SigLIP", "Transformers", "FastAPI", "Next.js", "Qdrant"],
    Features: [
      "Complementary item retrieval: recommend items that work together across clothing categories, rather than simply finding visually similar products.",
      "Cached image and text embeddings with a frozen Fashion-SigLIP backbone and an outfit-context Transformer for target-item retrieval.",
      "Evaluation on the Polyvore fill-in-the-blank benchmark with disjoint item splits to check generalization and prevent train/test overlap.",
      "Visual-language-model judging and qualitative inspection alongside benchmark evaluation to assess outfit compatibility.",
      "FastAPI and Next.js prototype for catalog exploration, wardrobe input, and outfit completion.",
    ],
  },
  {
    id: "nxn-vto-model-database",
    Logo: "/logos/nxn.png",
    Title: "NxN Labs — Virtual Try-On Model Database",
    Img: "/projects/nxn-vto.svg",
    Description: "A computer vision collaboration to organize fashion model imagery into a searchable dataset for virtual try-on research. My work included preparing the Zara image collection and running GPU-based face filtering as part of a shared detection, embedding, and clustering pipeline.",
    TechStack: ["Python", "DeepFace", "RetinaFace", "Ray", "AWS S3", "HDBSCAN"],
    Features: [
      "Prepared fashion imagery for a shared virtual try-on model database, with separate ingestion, filtering, embedding, and clustering stages.",
      "Processed the Zara collection using DeepFace/RetinaFace workflows to identify images containing model faces.",
      "Distributed image-processing batches across four GPUs with Ray and exported image-level results for downstream review.",
      "Team pipeline explored face embeddings and density-based clustering to group model images without requiring a predefined number of people.",
      "Cluster visualization and metadata organization supported inspection and dataset curation.",
    ],
  },
];
