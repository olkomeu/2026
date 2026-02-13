<?php

class pessoa{
    public $nome;//atributo

    public function fala() { //metodo
        
    return "O meu nome é". $this->nome;
    
        }
}

$Lucas = new pessoa();
$Lucas->nome = "Lucas da silva";
echo $Lucas->fala();

?>