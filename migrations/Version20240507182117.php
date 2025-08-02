<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20240507182117 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE TABLE objects (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, imei VARCHAR(150) NOT NULL, name VARCHAR(50) NOT NULL, plate_number VARCHAR(50) NOT NULL, sim_number VARCHAR(100) NOT NULL)');
        $this->addSql('CREATE TABLE objets (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL)');
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('DROP TABLE objects');
        $this->addSql('DROP TABLE objets');
    }
}
