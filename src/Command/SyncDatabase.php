<?php
namespace App\Command;

use App\Entity\Objects;
use App\Services\ApiRequest;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Contracts\HttpClient\HttpClientInterface;
use Symfony\Component\Console\Style\SymfonyStyle;

#[AsCommand(name: 'app:syncdatabase')]
class SyncDatabase extends Command
{
    private $entityManagerInterface;
    private $client;
    public function __construct(EntityManagerInterface $entityManagerInterface,HttpClientInterface $client)
    {
        parent::__construct(null);
        $this->entityManagerInterface = $entityManagerInterface;
        $this->client = $client;
    }
    protected function configure(): void
    {
        $this
            ->setDescription('Start sync database')
            ->setHelp('This command allows you to sync database...')
        ;
    }
    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $io = new SymfonyStyle($input, $output);
        $apiservice = new ApiRequest($this->client);
        $result = $apiservice->getallobject();
        $io->progressStart(count($result));
        foreach ($result as $objet) {
            $data = new Objects();
            $data->setImei($objet["imei"]);
            $data->setName($objet["name"]);
            $data->setPlateNumber(strtolower(str_replace(" ", "",$objet["plate_number"])));
            $data->setSimNumber($objet["sim_number"]);
            $this->entityManagerInterface->persist($data);
            $io->progressAdvance();
        }
        $this->entityManagerInterface->flush();
        //print_r($result);
        return Command::SUCCESS;
    }
}