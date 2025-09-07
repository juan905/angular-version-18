import { Component, signal } from '@angular/core';
import { Character } from '../../interface/Characters.interface';

@Component({
  selector: 'app-dragonball',
  imports: [],
  templateUrl: './dragonball.component.html',
  styleUrl: './dragonball.component.css'
})
export class DragonballComponent {

  name = signal('');
  power = signal(0)

  characters = signal<Character[]>([
    {id: 1, name: 'Goku', power: 9001},
  ])

  addCharacter(){
    if (!this.name || !this.power() || this.power() <= 0) {
      return;
    }
    const newCharacter: Character = {
      id: this.characters.length + 1,
      name: this.name(),
      power: this.power() 
    }
    this.characters.update((list) =>[...list, newCharacter]);
    this.resetFields();
  }

  resetFields(){
    this.name.set('');
    this.power.set(0)
  }
  

}
