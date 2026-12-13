CREATE DATABASE IF NOT EXISTS nova_rota_tech
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE nova_rota_tech;

-- 1. Cria o banco de dados com suporte a acentuação
CREATE DATABASE IF NOT EXISTS nova_rota_tech
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

-- 2. Seleciona o banco para uso
USE nova_rota_tech;

-- 3. Tabela de Participantes
CREATE TABLE IF NOT EXISTS `participantes` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `nome` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `area_interesse` varchar(255) DEFAULT NULL,
  `nivel_experiencia` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Tabela de Trilhas
CREATE TABLE IF NOT EXISTS `trilhas` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `titulo` varchar(255) DEFAULT NULL,
  `descricao` varchar(255) DEFAULT NULL,
  `nivel` varchar(255) DEFAULT NULL,
  `carga_horaria` int DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Tabela de Inscrições
CREATE TABLE IF NOT EXISTS `inscricoes` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `data_inscricao` date DEFAULT NULL,
  `status` varchar(255) DEFAULT NULL,
  `participante_id` bigint DEFAULT NULL,
  `trilha_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK7fxxro1gtqgjpav0w9et8lvo4` (`participante_id`),
  KEY `FK5wofgffwssw07abexcrtplr7q` (`trilha_id`),
  CONSTRAINT `FK5wofgffwssw07abexcrtplr7q` FOREIGN KEY (`trilha_id`) REFERENCES `trilhas` (`id`),
  CONSTRAINT `FK7fxxro1gtqgjpav0w9et8lvo4` FOREIGN KEY (`participante_id`) REFERENCES `participantes` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;