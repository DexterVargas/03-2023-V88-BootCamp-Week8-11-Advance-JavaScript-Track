-- MySQL dump 10.13  Distrib 8.0.32, for Win64 (x86_64)
--
-- Host: localhost    Database: sports_player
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
-- Table structure for table `genders`
--

DROP TABLE IF EXISTS `genders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `genders` (
  `id` int NOT NULL AUTO_INCREMENT,
  `gender` varchar(45) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `genders`
--

LOCK TABLES `genders` WRITE;
/*!40000 ALTER TABLE `genders` DISABLE KEYS */;
INSERT INTO `genders` VALUES (1,'Male','2023-01-29 13:42:03','2023-01-29 13:42:03'),(2,'Female','2023-01-29 13:42:03','2023-01-29 13:42:03');
/*!40000 ALTER TABLE `genders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `player`
--

DROP TABLE IF EXISTS `player`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `player` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(45) DEFAULT NULL,
  `sport_id` int NOT NULL,
  `gender` varchar(45) DEFAULT NULL,
  `image_path` varchar(255) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_player_gender_idx` (`gender`),
  KEY `fk_player_sports1_idx` (`sport_id`),
  CONSTRAINT `fk_player_sports1` FOREIGN KEY (`sport_id`) REFERENCES `sports` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=53 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `player`
--

LOCK TABLES `player` WRITE;
/*!40000 ALTER TABLE `player` DISABLE KEYS */;
INSERT INTO `player` VALUES (1,'Dexter Vargas',2,'M','VolleyM.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(2,'PHP Sakalam',4,'F','Soccer-F.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(3,'Maria Mercedes',2,'F','Volley-F.jpg','2023-01-29 13:47:03','2023-01-29 13:47:03'),(4,'Ivana Alawi',5,'F','FootballF.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(5,'Mia Kal',5,'F','FootballF.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(6,'Anya Forger',3,'F','basball-f.jpg','2023-01-29 13:47:03','2023-01-29 13:47:03'),(7,'Rukia Kuchiki',2,'F','Volley-F.jpg','2023-01-29 13:47:03','2023-01-29 13:47:03'),(8,'Kenpachi Zaraki',1,'M','BasketBall-M.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(9,'Lebron James',1,'M','BasketBall-M.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(10,'Leonel Messi',4,'M','Soccer-M.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(11,'Hinata Naruto',2,'F','Volley-F.jpg','2023-01-29 13:47:03','2023-01-29 13:47:03'),(12,'Base BallBall',3,'M','Baseball-M.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(13,'Coding Village',1,'F','BasketBall-F.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(14,'Rangiku Matsumoto',5,'M','football-M.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(15,'Shadow Garden',2,'F','Volley-F.jpg','2023-01-29 13:47:03','2023-01-29 13:47:03'),(16,'Kobe Bryant',1,'M','BasketBall-M.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(17,'Cristiano Ronaldo',4,'M','Soccer-M.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(18,'Aling Maring',5,'F','FootballF.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(19,'Kapitan Tutan',3,'M','Baseball-M.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(20,'Valdes Valdez',2,'F','Volley-F.jpg','2023-01-29 13:47:03','2023-01-29 13:47:03'),(22,'Sparky Spark',1,'F','BasketBall-F.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(23,'Kylie Jenner',1,'F','BasketBall-F.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(24,'Cardi B',2,'F','Volley-F.jpg','2023-01-29 13:47:03','2023-01-29 13:47:03'),(25,'Jessica Soho',3,'F','basball-f.jpg','2023-01-29 13:47:03','2023-01-29 13:47:03'),(26,'Aling Puring',4,'F','Soccer-F.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(27,'Magdalena Anuproblema',5,'F','FootballF.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(28,'Carla Es',1,'F','BasketBall-F.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(29,'Cherry Blossom',2,'F','Volley-F.jpg','2023-01-29 13:47:03','2023-01-29 13:47:03'),(30,'Jessica Alba',3,'F','basball-f.jpg','2023-01-29 13:47:03','2023-01-29 13:47:03'),(31,'Diana ZUbiri',4,'F','Soccer-F.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(32,'Rossana Roses',5,'F','FootballF.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(38,'Wally Bayola',1,'M','BasketBall-M.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(41,'Mang Puro',4,'M','Soccer-M.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(44,'Mang Knorr',2,'M','VolleyM.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(45,'Jess Soho',3,'M','Baseball-M.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(47,'Mango Shake ',4,'M','football-M.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(48,'Kuya Bert',1,'M','BasketBall-M.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(49,'Michael V',2,'M','VolleyM.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(50,'Vhong Navarro',3,'M','Baseball-M.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(51,'Vice Gandalalaki',4,'M','Soccer-M.png','2023-01-29 13:47:03','2023-01-29 13:47:03'),(52,'Robin Hood ',5,'M','football-M.png','2023-01-29 13:47:03','2023-01-29 13:47:03');
/*!40000 ALTER TABLE `player` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sports`
--

DROP TABLE IF EXISTS `sports`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `sports` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(45) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sports`
--

LOCK TABLES `sports` WRITE;
/*!40000 ALTER TABLE `sports` DISABLE KEYS */;
INSERT INTO `sports` VALUES (1,'Basketball','2023-01-29 13:42:03','2023-01-29 13:42:03'),(2,'Volleyball','2023-01-29 13:42:03','2023-01-29 13:42:03'),(3,'Baseball','2023-01-29 13:42:03','2023-01-29 13:42:03'),(4,'Soccer','2023-01-29 13:42:03','2023-01-29 13:42:03'),(5,'Football','2023-01-29 13:42:03','2023-01-29 13:42:03');
/*!40000 ALTER TABLE `sports` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2023-03-20 19:17:32
