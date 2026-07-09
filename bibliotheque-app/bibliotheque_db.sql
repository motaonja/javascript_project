-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : mar. 17 juin 2025 à 19:34
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `bibliotheque_db`
--

-- --------------------------------------------------------

--
-- Structure de la table `auteurs`
--

CREATE TABLE `auteurs` (
  `id` int(11) NOT NULL,
  `nom` varchar(100) NOT NULL,
  `prenom` varchar(100) NOT NULL,
  `date_naissance` date DEFAULT NULL,
  `nationalite` varchar(50) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Déchargement des données de la table `auteurs`
--

INSERT INTO `auteurs` (`id`, `nom`, `prenom`, `date_naissance`, `nationalite`, `created_at`, `updated_at`) VALUES
(1, 'Hugo', 'Victor', '1802-02-26', 'Française', '2025-06-03 08:02:18', '2025-06-03 08:02:18'),
(2, 'Verne', 'Jules', '1828-02-08', 'Française', '2025-06-03 08:02:18', '2025-06-03 08:02:18'),
(3, 'Camus', 'Albert', '1913-11-07', 'Française', '2025-06-03 08:02:18', '2025-06-03 08:02:18'),
(4, 'Orwell', 'George', '1903-06-25', 'Britannique', '2025-06-03 08:02:18', '2025-06-03 08:02:18'),
(5, 'Asimov', 'Isaac', '1920-01-02', 'Américaine', '2025-06-03 08:02:18', '2025-06-03 08:02:18'),
(6, 'jbkbkb', 'bhbhjb', '1940-09-12', 'Malagasy', '2025-06-05 12:55:54', '2025-06-05 12:55:54');

-- --------------------------------------------------------

--
-- Structure de la table `categories`
--

CREATE TABLE `categories` (
  `id` int(11) NOT NULL,
  `nom` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Déchargement des données de la table `categories`
--

INSERT INTO `categories` (`id`, `nom`, `description`, `created_at`, `updated_at`) VALUES
(1, 'Fiction', 'Romans, nouvelles et récits imaginaires', '2025-06-03 08:02:18', '2025-06-03 08:02:18'),
(2, 'Sciences', 'Ouvrages scientifiques et techniques', '2025-06-03 08:02:18', '2025-06-03 08:02:18'),
(3, 'Histoire', 'Livres d\'histoire et biographies', '2025-06-03 08:02:18', '2025-06-03 08:02:18'),
(4, 'Informatique', 'Programmation et technologies', '2025-06-03 08:02:18', '2025-06-03 08:02:18'),
(5, 'Philosophie', 'Ouvrages de réflexion philosophique', '2025-06-03 08:02:18', '2025-06-03 08:02:18');

-- --------------------------------------------------------

--
-- Structure de la table `emprunts`
--

CREATE TABLE `emprunts` (
  `id` int(11) NOT NULL,
  `livre_id` int(11) NOT NULL,
  `membre_id` int(11) NOT NULL,
  `date_emprunt` date DEFAULT curdate(),
  `date_retour_prevue` date NOT NULL,
  `date_retour_effective` date DEFAULT NULL,
  `statut` enum('en_cours','retourne','en_retard') DEFAULT 'en_cours',
  `commentaires` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Déchargement des données de la table `emprunts`
--

INSERT INTO `emprunts` (`id`, `livre_id`, `membre_id`, `date_emprunt`, `date_retour_prevue`, `date_retour_effective`, `statut`, `commentaires`, `created_at`, `updated_at`) VALUES
(1, 2, 2, '2025-06-03', '2025-06-17', '2025-06-03', 'retourne', NULL, '2025-06-03 08:30:15', '2025-06-03 08:34:21'),
(2, 2, 3, '2025-06-03', '2025-06-17', '2025-06-03', 'retourne', NULL, '2025-06-03 08:31:50', '2025-06-03 08:34:19'),
(3, 4, 1, '2025-06-03', '2025-06-17', '2025-06-03', 'retourne', NULL, '2025-06-03 14:41:40', '2025-06-03 14:41:48'),
(4, 1, 1, '2025-06-04', '2025-06-18', '2025-06-05', 'retourne', NULL, '2025-06-04 07:01:18', '2025-06-05 14:46:10'),
(5, 1, 1, '2025-06-04', '2025-06-18', '2025-06-04', 'retourne', NULL, '2025-06-04 08:06:25', '2025-06-04 08:06:33'),
(6, 4, 2, '2025-06-05', '2025-06-19', '2025-06-05', 'retourne', NULL, '2025-06-05 07:08:37', '2025-06-05 07:08:42'),
(7, 5, 4, '2025-06-05', '2025-06-19', '2025-06-05', 'retourne', NULL, '2025-06-05 07:37:05', '2025-06-05 07:37:17'),
(8, 5, 2, '2025-06-05', '2025-06-05', '2025-06-05', 'retourne', NULL, '2025-06-05 13:17:17', '2025-06-05 13:17:57'),
(9, 5, 5, '2025-06-05', '2025-06-05', '2025-06-05', 'retourne', NULL, '2025-06-05 14:25:38', '2025-06-05 14:33:17'),
(10, 4, 3, '2025-06-05', '2025-06-05', '2025-06-05', 'retourne', NULL, '2025-06-05 14:26:05', '2025-06-05 14:33:27'),
(11, 5, 2, '2025-06-05', '2025-06-05', '2025-06-05', 'retourne', NULL, '2025-06-05 14:34:58', '2025-06-05 14:44:51'),
(12, 5, 4, '2025-06-05', '2025-06-05', '2025-06-05', 'retourne', NULL, '2025-06-05 14:43:11', '2025-06-05 14:44:57'),
(13, 6, 2, '2025-06-05', '2025-06-05', '2025-06-05', 'retourne', NULL, '2025-06-05 14:52:49', '2025-06-05 14:53:03'),
(14, 6, 4, '2025-06-05', '2025-06-05', '2025-06-06', 'retourne', NULL, '2025-06-05 14:53:41', '2025-06-06 10:06:30'),
(15, 6, 5, '2025-06-05', '2025-06-05', '2025-06-06', 'retourne', NULL, '2025-06-05 14:54:07', '2025-06-06 06:29:05'),
(16, 6, 3, '2025-06-06', '2025-06-06', '2025-06-06', 'retourne', NULL, '2025-06-06 10:09:00', '2025-06-06 10:17:57'),
(17, 6, 3, '2025-06-06', '2025-06-06', '2025-06-06', 'en_cours', NULL, '2025-06-06 10:25:26', '2025-06-06 13:03:44'),
(18, 4, 4, '2025-06-06', '2025-06-06', '2025-06-07', 'en_cours', NULL, '2025-06-06 14:07:45', '2025-06-07 06:29:18'),
(19, 6, 4, '2025-06-07', '2025-06-07', '2025-06-07', 'en_cours', NULL, '2025-06-07 06:30:17', '2025-06-07 07:41:31'),
(20, 4, 5, '2025-06-07', '2025-06-07', '2025-06-08', 'en_cours', NULL, '2025-06-07 06:30:35', '2025-06-08 08:48:17'),
(21, 7, 6, '2025-06-08', '2025-06-08', '2025-06-08', 'en_cours', NULL, '2025-06-08 08:46:24', '2025-06-08 08:48:23'),
(22, 8, 6, '2025-06-08', '2025-06-08', NULL, 'en_cours', NULL, '2025-06-08 08:48:59', '2025-06-08 08:48:59');

-- --------------------------------------------------------

--
-- Structure de la table `livres`
--

CREATE TABLE `livres` (
  `id` int(11) NOT NULL,
  `titre` varchar(255) NOT NULL,
  `isbn` varchar(20) DEFAULT NULL,
  `auteur_id` int(11) DEFAULT NULL,
  `categorie_id` int(11) DEFAULT NULL,
  `date_publication` date DEFAULT NULL,
  `nombre_pages` int(11) DEFAULT NULL,
  `editeur` varchar(100) DEFAULT NULL,
  `langue` varchar(50) DEFAULT 'Français',
  `resume` text DEFAULT NULL,
  `quantite_totale` int(11) DEFAULT 1,
  `quantite_disponible` int(11) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Déchargement des données de la table `livres`
--

INSERT INTO `livres` (`id`, `titre`, `isbn`, `auteur_id`, `categorie_id`, `date_publication`, `nombre_pages`, `editeur`, `langue`, `resume`, `quantite_totale`, `quantite_disponible`, `created_at`, `updated_at`) VALUES
(1, 'Les Misérables', '978-2-07-037367-6', 1, 1, '1862-01-01', 1488, 'Gallimard', 'Français', NULL, 3, 3, '2025-06-03 08:02:18', '2025-06-05 14:46:10'),
(2, 'Vingt mille lieues sous les mers', '978-2-07-037368-3', 2, 1, '1870-01-01', 424, 'Hachette', 'Français', NULL, 2, 2, '2025-06-03 08:02:18', '2025-06-03 08:34:22'),
(3, 'L\'Étranger', '978-2-07-036002-7', 3, 1, '1942-01-01', 186, 'Gallimard', 'Français', NULL, 4, 4, '2025-06-03 08:02:18', '2025-06-05 14:48:07'),
(4, '1984', '978-0-452-28423-4', 4, 1, '1949-01-01', 328, 'Secker & Warburg', 'Français', NULL, 2, 2, '2025-06-03 08:02:18', '2025-06-08 08:48:18'),
(5, 'Foundation', '978-0-553-29335-0', 5, 2, '1950-12-28', 244, 'Gnome Press', 'Français', '', 2, 2, '2025-06-03 08:02:18', '2025-06-05 14:44:57'),
(6, 'zdz', '978-0-553-29335-9', 1, 5, '2022-10-19', 888, 'Gnome Press', 'malagasy', 'd,endkjne=evevee', 5, 5, '2025-06-05 14:52:11', '2025-06-07 07:41:32'),
(7, 'Node.js livre', '978-0-452-28423-7', 2, 4, '2015-05-04', 400, 'Secker & Warburg', 'Français', 'fizhrzuhgrzuhgruhguzhguzhuirhrhrhgrhguigzh', 3, 3, '2025-06-08 08:42:48', '2025-06-08 08:48:23'),
(8, 'La compte de dracula', '978-0-553-29335-6', 5, 3, '2012-08-21', 1990, 'Gnome Press', 'Anglais', 'jqkjncdncdjknckjd', 10, 9, '2025-06-08 08:44:46', '2025-06-08 08:48:59');

-- --------------------------------------------------------

--
-- Structure de la table `membres`
--

CREATE TABLE `membres` (
  `id` int(11) NOT NULL,
  `nom` varchar(100) NOT NULL,
  `prenom` varchar(100) NOT NULL,
  `email` varchar(150) DEFAULT NULL,
  `telephone` varchar(20) DEFAULT NULL,
  `adresse` text DEFAULT NULL,
  `date_inscription` date DEFAULT curdate(),
  `statut` enum('actif','suspendu','inactif') DEFAULT 'actif',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Déchargement des données de la table `membres`
--

INSERT INTO `membres` (`id`, `nom`, `prenom`, `email`, `telephone`, `adresse`, `date_inscription`, `statut`, `created_at`, `updated_at`) VALUES
(1, 'Dupont', 'Jean', 'jean.dupont@email.com', '0123456789', '123 Rue de la Paix, Paris', '2025-06-03', 'actif', '2025-06-03 08:02:19', '2025-06-03 08:02:19'),
(2, 'Martin', 'Marie', 'marie.martin@email.com', '0987654321', '456 Avenue des Champs, Lyon', '2025-06-03', 'actif', '2025-06-03 08:02:19', '2025-06-03 08:02:19'),
(3, 'Durand', 'Pierre', 'pierre.durand@email.com', '0147258369', '789 Boulevard Saint-Germain, Paris', '2025-06-03', 'actif', '2025-06-03 08:02:19', '2025-06-03 08:02:19'),
(4, 'Dominque', 'Tsiferana', 'tsiferana@gmail.com', '0338754322', 'Andrainjato', '2025-06-05', 'actif', '2025-06-05 07:36:42', '2025-06-05 07:36:42'),
(5, 'Valimbavaka', 'Onja', 'motaonja@gmail.com', '0386255270', 'tobin\'adala', '2025-06-05', 'actif', '2025-06-05 14:25:10', '2025-06-05 14:25:10'),
(6, 'Alex', 'Gerdio', 'alex@gmail.com', '0328754305', 'Fianarantsoa', '2025-06-08', 'actif', '2025-06-08 08:45:52', '2025-06-08 08:45:52');

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `auteurs`
--
ALTER TABLE `auteurs`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nom` (`nom`);

--
-- Index pour la table `emprunts`
--
ALTER TABLE `emprunts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `livre_id` (`livre_id`),
  ADD KEY `membre_id` (`membre_id`);

--
-- Index pour la table `livres`
--
ALTER TABLE `livres`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `isbn` (`isbn`),
  ADD KEY `auteur_id` (`auteur_id`),
  ADD KEY `categorie_id` (`categorie_id`);

--
-- Index pour la table `membres`
--
ALTER TABLE `membres`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `auteurs`
--
ALTER TABLE `auteurs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT pour la table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `emprunts`
--
ALTER TABLE `emprunts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT pour la table `livres`
--
ALTER TABLE `livres`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT pour la table `membres`
--
ALTER TABLE `membres`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `emprunts`
--
ALTER TABLE `emprunts`
  ADD CONSTRAINT `emprunts_ibfk_1` FOREIGN KEY (`livre_id`) REFERENCES `livres` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `emprunts_ibfk_2` FOREIGN KEY (`membre_id`) REFERENCES `membres` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `livres`
--
ALTER TABLE `livres`
  ADD CONSTRAINT `livres_ibfk_1` FOREIGN KEY (`auteur_id`) REFERENCES `auteurs` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `livres_ibfk_2` FOREIGN KEY (`categorie_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
