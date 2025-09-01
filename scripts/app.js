import * as THREE from 'three'

const scene = new THREE.Scene()

const cubeGeometry = new THREE.BoxGeometry(1, 1, 1)
const cubeMaterial = new THREE.MeshBasicMaterial({color: 'red'})

const cubeMesh = new THREE.Mesh(cubeGeometry, cubeMaterial)

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, .1, 30)

camera.position.z = 5;

scene.add(cubeMesh)
// scene.add(camera)

const canvas = document.querySelector('.threejs')

const renderer = new THREE.WebGLRenderer({
    canvas
})

renderer.render(scene,camera)