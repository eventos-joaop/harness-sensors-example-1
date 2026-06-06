// Valida mensagens de commit no padrao Conventional Commits.
// Ex.: "feat: adiciona rota de leituras", "fix: corrige validacao de sensor"
module.exports = {
  extends: ["@commitlint/config-conventional"],
};
