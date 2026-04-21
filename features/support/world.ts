import { setWorldConstructor, World as CUCWorld } from '@cucumber/cucumber';

class World extends CUCWorld {
  public data: Record<string, any> = {};
}

setWorldConstructor(World);
