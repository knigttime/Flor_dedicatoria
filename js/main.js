const canvas = document.getElementById("renderCanvas");
const engine = new BABYLON.Engine(canvas, true);

(async () => {
  try {
    const scene = await createScene(engine, canvas);
    createParticles(scene);
    initMessages();

    engine.runRenderLoop(() => scene.render());

    window.addEventListener("resize", () => engine.resize());
  } catch (err) {
    console.error("Error:", err);
  }
})();