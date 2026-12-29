export default async (req, res) => {
  const { reqHandler } = await import('../dist/MatJar/server/server.mjs');
  return reqHandler(req, res);
};