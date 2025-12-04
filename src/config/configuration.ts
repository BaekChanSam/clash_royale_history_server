export default () => ({
  port: parseInt(process.env.PORT || '3000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  clashRoyale: {
    apiKey: process.env.CLASH_ROYALE_API_KEY || '',
    baseUrl: 'https://api.clashroyale.com/v1',
  },
});
