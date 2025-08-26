-- MySQL dump 10.13  Distrib 8.0.32, for Win64 (x86_64)
--
-- Host: localhost    Database: mvc_user
-- ------------------------------------------------------
-- Server version	8.0.31

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `first_name` varchar(45) DEFAULT NULL,
  `last_name` varchar(45) DEFAULT NULL,
  `email` varchar(45) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Dexter','Vargas','fake@email.com','$2a$10$SJorlecppRSqCBvbzWg.S.anH/uzSBpGP/BiMjzSzHGKJ7YiqRurq','2023-02-06 02:50:21',NULL),(3,'Jhonny','No Sins','sins@fake.com','$2a$10$111h4UEopeRvQ5R2ziAK8OhM2DCRA8Hg7kIsJKUhknFlgKqRry45K','2023-03-17 23:26:26',NULL),(4,'Saitama','Joppai','SaitamaJoppai@suki.com','$2a$10$GuibkLTnVxALmDuL6INHteIZiRidOixDlXnva1ErZqexFwnUM6Oti','2023-03-17 00:12:07',NULL),(5,'Dex','Var','deckster@fake.com','$2a$10$G90R7uLVzFM2xNIrt0AKBOIy1O1BdKVEokCBZaFQz1XggU6G2IsDW','2023-03-17 01:22:58',NULL),(6,'Shadow','Garden','shigeno@shadowgarden.anime','$2a$10$NZMHRLt1hhLndcQTv2IkAOwgfuDbTZwa1G0T3fAy9BfhwwjCESOGC','2023-03-17 07:01:48',NULL),(7,'Jhonny','No Sins','a@sins.com','$2a$10$GwBWC.uZyz1bYuzbEggs.eRNgs7IojNcr66etv2k/rKILhfICwywm','2023-03-19 16:37:51',NULL),(8,'Mang','Knorr','Knorr@fake.com','$2a$10$2QmJ/vbJT39QbJEz2/8XFukUAq7U/oLQTXp/0RhXTl/0vqJ0HXx8m','2023-03-19 23:34:06',NULL);
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2023-03-20  9:26:37
